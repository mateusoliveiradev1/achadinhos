// ─────────────────────────────────────────────────────────
// Core Use Case — importProduct
// ─────────────────────────────────────────────────────────

import type { ProductImportInput } from '@vitrio/validation'
import { type Result, Ok, Err, createLogger, generateId, slugify } from '@vitrio/shared'
import { Product } from '../entities/product'
import type { Database } from '@vitrio/db'
import {
    categories,
    products,
    productImages,
    productVariants,
    productAttributes,
    sellers,
    marketplaces,
    productPriceSnapshots,
    productAvailabilitySnapshots,
} from '@vitrio/db'
import { eq, and } from 'drizzle-orm'
import { CollectionAssignmentService } from '../services/collection-assignment'

const logger = createLogger('import-product')

export interface ImportProductDeps {
    db: Database
    autoActivate?: boolean
}

export async function importProduct(
    input: ProductImportInput,
    { db }: ImportProductDeps,
): Promise<Result<Product, Error>> {
    try {
        const tx = db // Use db directly instead of transaction for neon-http compatibility
        // 1. Resolve or create marketplace
        const marketplaceName =
            input.source === 'mercadolivre' ? 'Mercado Livre' : input.source

        let [marketplace] = await tx
            .select()
            .from(marketplaces)
            .where(eq(marketplaces.slug, input.source))

        if (!marketplace) {
            ;[marketplace] = await tx
                .insert(marketplaces)
                .values({
                    name: marketplaceName,
                    slug: input.source,
                    displayName: marketplaceName,
                })
                .returning()
        }

        if (!marketplace) return Err(new Error('Failed to resolve marketplace'))

        // 2. Resolve or create seller
        let sellerId: string | null = null
        if (input.sellerName) {
            const sellerSlug = slugify(input.sellerName)
            let [seller] = await tx
                .select()
                .from(sellers)
                .where(
                    and(
                        eq(sellers.marketplace, marketplace.slug as any),
                        input.sellerExternalId
                            ? eq(sellers.externalId, input.sellerExternalId)
                            : eq(sellers.slug, sellerSlug),
                    ),
                )

            if (!seller) {
                ;[seller] = await tx
                    .insert(sellers)
                    .values({
                        marketplace: marketplace.slug as any,
                        name: input.sellerName,
                        slug: sellerSlug,
                        externalId: input.sellerExternalId,
                    })
                    .returning()
            }
            if (seller) sellerId = seller.id
        }

        // 2.5 Resolve or create category
        let categoryId: string | null = null
        if (input.categoryName) {
            const categorySlug = slugify(input.categoryName)
            let [category] = await tx
                .select()
                .from(categories)
                .where(eq(categories.slug, categorySlug))

            if (!category) {
                ;[category] = await tx
                    .insert(categories)
                    .values({
                        name: input.categoryName,
                        slug: categorySlug,
                        sortOrder: 0,
                    })
                    .returning()
            }
            if (category) categoryId = category.id
        }

        // 3. Find existing product
        const [existingRecord] = await tx
            .select()
            .from(products)
            .where(
                and(
                    eq(products.source, input.source),
                    eq(products.sourceProductId, input.sourceProductId),
                ),
            )

        let productId: string
        let productEntity: Product
        let isNew = false

        if (existingRecord) {
            productId = existingRecord.id

            // Reconstruct entity
            productEntity = new Product({
                id: existingRecord.id,
                source: existingRecord.source,
                sourceProductId: existingRecord.sourceProductId,
                slug: existingRecord.slug,
                title: existingRecord.title,
                currentPrice: Number(existingRecord.currentPrice),
                originalPrice: existingRecord.originalPrice ? Number(existingRecord.originalPrice) : null,
                currency: existingRecord.currency,
                isAvailable: existingRecord.isAvailable,
                stockQuantity: existingRecord.stockQuantity ?? 0,
                status: existingRecord.status as any,
                internalScore: existingRecord.internalScore,
                sourceUrl: existingRecord.sourceUrl,
                isFeatured: existingRecord.isFeatured,
                clickCount: existingRecord.clickCount,
                reviewCount: existingRecord.reviewCount,
            })

            const pricesToUpdate = { current: input.currentPrice, original: input.originalPrice }
            let needsUpdate = false

            // Update price if changed
            if (Number(existingRecord.currentPrice) !== input.currentPrice ||
                (existingRecord.originalPrice ? Number(existingRecord.originalPrice) : null) !== (input.originalPrice ?? null)) {
                productEntity = productEntity.updatePrice(pricesToUpdate)
                needsUpdate = true
            }

            // Mark availability if changed
            if (existingRecord.isAvailable !== input.isAvailable) {
                productEntity = input.isAvailable
                    ? productEntity.markAsAvailable(input.stockQuantity)
                    : productEntity.markAsUnavailable()
                needsUpdate = true
            }

            // Check if other fields need updates
            if (existingRecord.title !== input.title || existingRecord.stockQuantity !== input.stockQuantity) {
                // Return a new state reference for the entity
                productEntity = new Product({
                    ...productEntity.state,
                    title: input.title,
                    stockQuantity: input.stockQuantity ?? 0,
                })
                needsUpdate = true
            }

            // Run update query if needed
            if (needsUpdate) {
                await tx
                    .update(products)
                    .set({
                        title: input.title,
                        shortDescription: input.shortDescription,
                        longDescription: input.longDescription,
                        currentPrice: String(productEntity.state.currentPrice),
                        originalPrice: productEntity.state.originalPrice ? String(productEntity.state.originalPrice) : null,
                        discountPercent: productEntity.discountPercent,
                        isAvailable: productEntity.state.isAvailable,
                        stockQuantity: productEntity.state.stockQuantity,
                        thumbnailUrl: input.thumbnailUrl,
                        sourceUrl: input.sourceUrl,
                        rating: input.rating ? String(input.rating) : null,
                        reviewCount: input.reviewCount,
                        sellerId,
                        categoryId,
                        updatedAt: new Date(),
                    })
                    .where(eq(products.id, productId))
            }

            logger.info('Product updated', { productId, title: productEntity.state.title })
        } else {
            isNew = true
            productId = generateId()
            const baseSlug = slugify(input.title)
            const slug = `${baseSlug}-${input.sourceProductId.slice(-4).toLowerCase()}`

            productEntity = Product.create({
                id: productId,
                source: input.source,
                sourceProductId: input.sourceProductId,
                slug,
                title: input.title,
                currentPrice: input.currentPrice,
                originalPrice: input.originalPrice ?? null,
                currency: input.currency ?? 'BRL',
                isAvailable: input.isAvailable,
                stockQuantity: input.stockQuantity ?? 0,
                sourceUrl: input.sourceUrl,
            })

            if (arguments[1].autoActivate && productEntity.canActivate()) {
                productEntity = productEntity.activate()
            }

            await tx.insert(products).values({
                id: productId,
                source: input.source,
                sourceProductId: input.sourceProductId,
                slug,
                title: input.title,
                shortDescription: input.shortDescription,
                longDescription: input.longDescription,
                currentPrice: String(productEntity.state.currentPrice),
                originalPrice: productEntity.state.originalPrice ? String(productEntity.state.originalPrice) : null,
                discountPercent: productEntity.discountPercent,
                currency: productEntity.state.currency,
                isAvailable: productEntity.state.isAvailable,
                stockQuantity: productEntity.state.stockQuantity,
                thumbnailUrl: input.thumbnailUrl,
                sourceUrl: input.sourceUrl,
                rating: input.rating ? String(input.rating) : null,
                reviewCount: input.reviewCount ?? 0,
                marketplaceId: marketplace.id,
                sellerId,
                categoryId,
                status: productEntity.state.status,
                internalScore: productEntity.state.internalScore,
            })

            logger.info('Product created', { productId, title: productEntity.state.title })
        }

        // 4. Record Price Snapshot
        await tx.insert(productPriceSnapshots).values({
            productId,
            price: String(input.currentPrice),
            originalPrice: input.originalPrice ? String(input.originalPrice) : null,
        })

        // 5. Replace Images (Delete existing and insert new if any are provided)
        if (input.images && input.images.length > 0) {
            await tx.delete(productImages).where(eq(productImages.productId, productId))
            await tx.insert(productImages).values(
                input.images.map((img, i) => ({
                    productId,
                    url: img.url,
                    altText: img.altText,
                    isPrimary: i === 0,
                    sortOrder: i,
                })),
            )
        }

        // 6. Replace Attributes
        if (input.attributes && input.attributes.length > 0) {
            await tx.delete(productAttributes).where(eq(productAttributes.productId, productId))
            await tx.insert(productAttributes).values(
                input.attributes.map((attr, i) => ({
                    productId,
                    key: attr.key,
                    value: attr.value,
                    group: attr.group,
                    sortOrder: i,
                })),
            )
        }

        // 7. Replace Variants
        if (input.variants && input.variants.length > 0) {
            await tx.delete(productVariants).where(eq(productVariants.productId, productId))
            await tx.insert(productVariants).values(
                input.variants.map((v) => ({
                    productId,
                    name: v.name,
                    value: v.value,
                    price: v.price ? String(v.price) : null,
                    isAvailable: v.isAvailable,
                })),
            )
        }

        // 8. Evaluate Smart Collections
        const collectionService = new CollectionAssignmentService(db)
        await collectionService.assignSmartCollections({
            id: productEntity.state.id,
            title: productEntity.state.title,
            currentPrice: productEntity.state.currentPrice,
            discountPercent: productEntity.discountPercent,
            source: productEntity.state.source
        })

        return Ok(productEntity)
    } catch (error) {
        logger.error('Failed to import product', { error: String(error), input })
        return Err(error instanceof Error ? error : new Error(String(error)))
    }
}
