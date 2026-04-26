// ─────────────────────────────────────────────────────────
// Test Factories — Consistent test data generation
// ─────────────────────────────────────────────────────────

import type { ProductOutput, ProductDetailOutput } from '@vitrio/contracts'

let counter = 0
function nextId(): string {
    counter++
    return `00000000-0000-0000-0000-${String(counter).padStart(12, '0')}`
}

export function resetFactoryCounter(): void {
    counter = 0
}

export function createProductOutput(overrides: Partial<ProductOutput> = {}): ProductOutput {
    const id = overrides.id ?? nextId()
    return {
        id,
        slug: `test-product-${id.slice(-4)}`,
        source: 'mercadolivre',
        sourceProductId: `ML-${id.slice(-6)}`,
        title: 'Test Product',
        shortDescription: 'A great test product',
        currentPrice: 99.9,
        originalPrice: 149.9,
        discountPercent: 33,
        currency: 'BRL',
        isAvailable: true,
        thumbnailUrl: 'https://example.com/thumb.jpg',
        rating: 4.5,
        reviewCount: 42,
        isFeatured: false,
        categorySlug: 'electronics',
        categoryName: 'Eletrônicos',
        brandSlug: 'test-brand',
        brandName: 'Test Brand',
        sellerName: 'Test Seller',
        marketplaceName: 'Mercado Livre',
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        ...overrides,
    }
}

export function createProductDetailOutput(
    overrides: Partial<ProductDetailOutput> = {},
): ProductDetailOutput {
    const base = createProductOutput(overrides)
    return {
        ...base,
        longDescription: 'A detailed description of this test product.',
        sourceUrl: 'https://mercadolivre.com.br/item/123',
        affiliateUrl: 'https://mercadolivre.com.br/item/123?ref=vitrio',
        stockQuantity: 10,
        internalScore: 75,
        clickCount: 100,
        seoTitle: null,
        seoDescription: null,
        images: [
            { id: nextId(), url: 'https://example.com/img1.jpg', altText: 'Front', width: 800, height: 800, isPrimary: true, sortOrder: 0 },
            { id: nextId(), url: 'https://example.com/img2.jpg', altText: 'Side', width: 800, height: 800, isPrimary: false, sortOrder: 1 },
        ],
        variants: [],
        attributes: [
            { key: 'Cor', value: 'Preto', group: 'Aparência' },
            { key: 'Peso', value: '500g', group: 'Especificações' },
        ],
        ...overrides,
    }
}

// ─────────────────────────────────────────────────────────
// Test Helpers
// ─────────────────────────────────────────────────────────

export function createManyProducts(count: number, overrides: Partial<ProductOutput> = {}): ProductOutput[] {
    return Array.from({ length: count }, (_, i) =>
        createProductOutput({ title: `Product ${i + 1}`, ...overrides }),
    )
}
