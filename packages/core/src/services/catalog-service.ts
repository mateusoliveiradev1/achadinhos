// ─────────────────────────────────────────────────────────
// Catalog Service — Real DB queries for product listing
// ─────────────────────────────────────────────────────────

import { eq, and, gte, lte, ilike, desc, asc, sql, isNull } from 'drizzle-orm'
import type { Database } from '@vitrio/db'
import {
    products,
    categories,
    brands,
    marketplaces,
    productCollections,
    productImages,
    productVariants,
    productAttributes,
    sellers,
} from '@vitrio/db'
import type { ProductOutput, ProductDetailOutput, ProductListOutput } from '@vitrio/contracts'
import type { ProductFilters } from '@vitrio/validation'

export class CatalogService {
    constructor(private db: Database) { }

    async listProducts(filters: ProductFilters): Promise<ProductListOutput> {
        const conditions = [
            eq(products.status, 'active'),
            isNull(products.deletedAt),
        ]

        if (filters.categorySlug) {
            const cat = await this.db.query.categories.findFirst({
                where: eq(categories.slug, filters.categorySlug),
            })
            if (cat) conditions.push(eq(products.categoryId, cat.id))
        }

        if (filters.brandSlug) {
            const brand = await this.db.query.brands.findFirst({
                where: eq(brands.slug, filters.brandSlug),
            })
            if (brand) conditions.push(eq(products.brandId, brand.id))
        }

        if (filters.minPrice !== undefined) {
            conditions.push(gte(products.currentPrice, String(filters.minPrice)))
        }

        if (filters.maxPrice !== undefined) {
            conditions.push(lte(products.currentPrice, String(filters.maxPrice)))
        }

        if (filters.minDiscount !== undefined) {
            conditions.push(gte(products.discountPercent, filters.minDiscount))
        }

        if (filters.isAvailable !== undefined) {
            conditions.push(eq(products.isAvailable, filters.isAvailable))
        }

        if (filters.isFeatured !== undefined) {
            conditions.push(eq(products.isFeatured, filters.isFeatured))
        }

        if (filters.search) {
            conditions.push(ilike(products.title, `%${filters.search}%`))
        }

        const orderBy = (() => {
            switch (filters.sort) {
                case 'price_asc':
                    return asc(products.currentPrice)
                case 'price_desc':
                    return desc(products.currentPrice)
                case 'discount':
                    return desc(products.discountPercent)
                case 'most_clicked':
                    return desc(products.clickCount)
                case 'newest':
                    return desc(products.createdAt)
                default:
                    return desc(products.internalScore)
            }
        })()

        const page = filters.page
        const pageSize = filters.pageSize
        const offset = (page - 1) * pageSize

        const [countResult, rows] = await Promise.all([
            this.db
                .select({ count: sql<number>`count(*)::int` })
                .from(products)
                .where(and(...conditions)),
            this.db.query.products.findMany({
                where: and(...conditions),
                orderBy: [orderBy],
                limit: pageSize,
                offset,
                with: {
                    category: true,
                    brand: true,
                    seller: true,
                    marketplace: true,
                },
            }),
        ])

        const total = countResult[0]?.count ?? 0

        const items: ProductOutput[] = rows.map((row) => ({
            id: row.id,
            slug: row.slug,
            source: row.source,
            sourceProductId: row.sourceProductId,
            title: row.title,
            shortDescription: row.shortDescription,
            currentPrice: Number(row.currentPrice),
            originalPrice: row.originalPrice ? Number(row.originalPrice) : null,
            discountPercent: row.discountPercent,
            currency: row.currency,
            isAvailable: row.isAvailable,
            thumbnailUrl: row.thumbnailUrl,
            rating: row.rating ? Number(row.rating) : null,
            reviewCount: row.reviewCount,
            isFeatured: row.isFeatured,
            categorySlug: row.category?.slug ?? null,
            categoryName: row.category?.name ?? null,
            brandSlug: row.brand?.slug ?? null,
            brandName: row.brand?.name ?? null,
            sellerName: row.seller?.name ?? null,
            marketplaceName: row.marketplace?.displayName ?? null,
            status: row.status,
            createdAt: row.createdAt.toISOString(),
            updatedAt: row.updatedAt.toISOString(),
        }))

        return {
            items,
            total,
            page,
            pageSize,
            totalPages: Math.ceil(total / pageSize),
        }
    }

    async getProductBySlug(slug: string): Promise<ProductDetailOutput | null> {
        const row = await this.db.query.products.findFirst({
            where: and(eq(products.slug, slug), isNull(products.deletedAt)),
            with: {
                category: true,
                brand: true,
                seller: true,
                marketplace: true,
                images: { orderBy: [asc(productImages.sortOrder)] },
                variants: true,
                attributes: { orderBy: [asc(productAttributes.sortOrder)] },
            },
        })

        if (!row) return null

        return {
            id: row.id,
            slug: row.slug,
            source: row.source,
            sourceProductId: row.sourceProductId,
            title: row.title,
            shortDescription: row.shortDescription,
            longDescription: row.longDescription,
            currentPrice: Number(row.currentPrice),
            originalPrice: row.originalPrice ? Number(row.originalPrice) : null,
            discountPercent: row.discountPercent,
            currency: row.currency,
            isAvailable: row.isAvailable,
            thumbnailUrl: row.thumbnailUrl,
            rating: row.rating ? Number(row.rating) : null,
            reviewCount: row.reviewCount,
            isFeatured: row.isFeatured,
            sourceUrl: row.sourceUrl,
            affiliateUrl: row.affiliateUrl,
            stockQuantity: row.stockQuantity,
            internalScore: row.internalScore,
            clickCount: row.clickCount,
            seoTitle: row.seoTitle,
            seoDescription: row.seoDescription,
            categorySlug: row.category?.slug ?? null,
            categoryName: row.category?.name ?? null,
            brandSlug: row.brand?.slug ?? null,
            brandName: row.brand?.name ?? null,
            sellerName: row.seller?.name ?? null,
            marketplaceName: row.marketplace?.displayName ?? null,
            status: row.status,
            createdAt: row.createdAt.toISOString(),
            updatedAt: row.updatedAt.toISOString(),
            images: row.images.map((img) => ({
                id: img.id,
                url: img.url,
                altText: img.altText,
                width: img.width,
                height: img.height,
                isPrimary: img.isPrimary,
                sortOrder: img.sortOrder,
            })),
            variants: row.variants.map((v) => ({
                id: v.id,
                name: v.name,
                value: v.value,
                price: v.price ? Number(v.price) : null,
                isAvailable: v.isAvailable,
            })),
            attributes: row.attributes.map((a) => ({
                key: a.key,
                value: a.value,
                group: a.group,
            })),
        }
    }

    async listCategories() {
        return this.db.query.categories.findMany({
            where: eq(categories.isActive, true),
            orderBy: [asc(categories.sortOrder), asc(categories.name)],
        })
    }

    async listBrands() {
        return this.db.query.brands.findMany({
            where: eq(brands.isActive, true),
            orderBy: [asc(brands.name)],
        })
    }

    async listMarketplaces() {
        return this.db.query.marketplaces.findMany({
            where: eq(marketplaces.isActive, true),
        })
    }

    async listCollections() {
        return this.db.query.productCollections.findMany({
            where: eq(productCollections.isActive, true),
            orderBy: [asc(productCollections.sortOrder)],
        })
    }
}
