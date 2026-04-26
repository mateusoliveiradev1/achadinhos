import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { createDb } from '@vitrio/db'
import { importProduct } from '../src/use-cases/import-product'
import { isOk, unwrap } from '@vitrio/shared'
import { products, marketplaces, sellers, redirectEvents } from '@vitrio/db'
import { eq, inArray } from 'drizzle-orm'
import { config } from 'dotenv'

config({ path: '../../.env.local' })

// Note: Using the real DB since this is an integration test.
// In CI, this would point to a test database.
const db = createDb(process.env.DATABASE_URL!)
const testSourceProductIds = ['MLB123456', 'MLB789012']

async function cleanupTestProducts() {
    const testProducts = await db
        .select({ id: products.id })
        .from(products)
        .where(inArray(products.sourceProductId, testSourceProductIds))

    const productIds = testProducts.map((product) => product.id)
    if (productIds.length === 0) return

    await db.delete(redirectEvents).where(inArray(redirectEvents.productId, productIds))
    await db.delete(products).where(inArray(products.id, productIds))
}

describe('importProduct Use Case', () => {
    beforeAll(async () => {
        await cleanupTestProducts()
    })

    afterAll(async () => {
        await cleanupTestProducts()
    })

    it('should create a new product and resolve marketplace/seller', async () => {
        const input = {
            source: 'mercadolivre' as const,
            sourceProductId: 'MLB123456',
            title: 'Test Product',
            currentPrice: 100.5,
            currency: 'BRL',
            isAvailable: true,
            stockQuantity: 10,
            reviewCount: 0,
            sellerName: 'Test Seller',
            sourceUrl: 'https://test.com/p/TEST-123',
        }

        const result = await importProduct(input, { db })

        if (!isOk(result)) {
            console.error('Import failed:', result.error)
        }

        expect(isOk(result)).toBe(true)
        const product = unwrap(result)

        expect(product.state.title).toBe('Test Product')
        expect(product.state.currentPrice).toBe(100.5)
        expect(product.state.status).toBe('draft') // New products start as draft
        expect(product.state.isAvailable).toBe(true)
        expect(product.state.stockQuantity).toBe(10)
        expect(product.id).toBeDefined()
        expect(product.slug).toContain('test-product-3456')

        // Verify DB relations
        const [savedProduct] = await db.select().from(products).where(eq(products.id, product.id))
        expect(savedProduct).toBeDefined()

        const [marketplace] = await db.select().from(marketplaces).where(eq(marketplaces.id, savedProduct!.marketplaceId!))
        expect(marketplace?.slug).toBe('mercadolivre')

        if (savedProduct!.sellerId) {
            const [seller] = await db.select().from(sellers).where(eq(sellers.id, savedProduct!.sellerId))
            expect(seller?.name).toBe('Test Seller')
        }
    })

    it('should update an existing product instead of creating a new one', async () => {
        const input1 = {
            source: 'mercadolivre' as const,
            sourceProductId: 'MLB789012',
            title: 'Original Title',
            currentPrice: 50.0,
            currency: 'BRL',
            isAvailable: true,
            stockQuantity: 5,
            reviewCount: 0,
            sourceUrl: 'https://test.com/p/TEST-456',
        }

        const result1 = await importProduct(input1, { db })
        if (!isOk(result1)) console.error('Import1 failed:', result1.error)
        expect(isOk(result1)).toBe(true)
        const product1 = unwrap(result1)

        // Second import simulates an update (e.g. price drop, title change)
        const input2 = {
            source: 'mercadolivre' as const,
            sourceProductId: 'MLB789012',
            title: 'Updated Title',
            currentPrice: 40.0,
            currency: 'BRL',
            isAvailable: true,
            stockQuantity: 3,
            reviewCount: 0,
            sourceUrl: 'https://test.com/p/TEST-456',
        }

        const result2 = await importProduct(input2, { db })
        if (!isOk(result2)) console.error('Import2 failed:', result2.error)
        expect(isOk(result2)).toBe(true)
        const product2 = unwrap(result2)

        // IDs should match
        expect(product2.id).toBe(product1.id)

        // Values should be updated
        expect(product2.state.title).toBe('Updated Title') // Still original slug usually, but entity state title updates
        expect(product2.state.currentPrice).toBe(40.0)
        expect(product2.state.stockQuantity).toBe(3)

        // DB Check
        const [savedProduct] = await db.select().from(products).where(eq(products.id, product1.id))
        expect(savedProduct?.title).toBe('Updated Title')
        expect(Number(savedProduct?.currentPrice)).toBe(40.0)
    })
})
