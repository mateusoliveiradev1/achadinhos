import { z } from 'zod'

// ─────────────────────────────────────────────────────────
// Common Schemas
// ─────────────────────────────────────────────────────────

export const paginationSchema = z.object({
    page: z.number().int().min(1).default(1),
    pageSize: z.number().int().min(1).max(100).default(24),
})

export const sortSchema = z.enum([
    'relevance',
    'price_asc',
    'price_desc',
    'discount',
    'most_clicked',
    'newest',
])

export const slugSchema = z
    .string()
    .min(1)
    .max(500)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Invalid slug format')

export const uuidSchema = z.string().uuid()

// ─────────────────────────────────────────────────────────
// Product Schemas
// ─────────────────────────────────────────────────────────

export const productFilterSchema = z.object({
    categorySlug: z.string().optional(),
    brandSlug: z.string().optional(),
    marketplaceSlug: z.string().optional(),
    minPrice: z.number().min(0).optional(),
    maxPrice: z.number().min(0).optional(),
    minDiscount: z.number().min(0).max(100).optional(),
    isAvailable: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
    search: z.string().max(200).optional(),
    sort: sortSchema.optional().default('relevance'),
    ...paginationSchema.shape,
})

export const productImportSchema = z.object({
    source: z.enum(['mercadolivre', 'amazon', 'shopee', 'magalu']),
    sourceProductId: z.string().min(1).max(255),
    title: z.string().min(1).max(500),
    shortDescription: z.string().max(2000).optional(),
    longDescription: z.string().optional(),
    currentPrice: z.number().min(0),
    originalPrice: z.number().min(0).optional(),
    currency: z.string().length(3).default('BRL'),
    isAvailable: z.boolean().default(true),
    stockQuantity: z.number().int().min(0).optional(),
    thumbnailUrl: z.string().url().optional(),
    sourceUrl: z.string().url(),
    affiliateUrl: z.string().url().optional(),
    rating: z.number().min(0).max(5).optional(),
    reviewCount: z.number().int().min(0).default(0),
    categoryName: z.string().optional(),
    brandName: z.string().optional(),
    sellerName: z.string().optional(),
    sellerExternalId: z.string().optional(),
    images: z
        .array(
            z.object({
                url: z.string().url(),
                altText: z.string().optional(),
                width: z.number().int().optional(),
                height: z.number().int().optional(),
            }),
        )
        .optional(),
    attributes: z
        .array(
            z.object({
                key: z.string().min(1),
                value: z.string().min(1),
                group: z.string().optional(),
            }),
        )
        .optional(),
    variants: z
        .array(
            z.object({
                name: z.string().min(1),
                value: z.string().min(1),
                price: z.number().min(0).optional(),
                isAvailable: z.boolean().default(true),
                sourceVariantId: z.string().optional(),
            }),
        )
        .optional(),
})

export type ProductImportInput = z.infer<typeof productImportSchema>
export type ProductFilters = z.infer<typeof productFilterSchema>

// ─────────────────────────────────────────────────────────
// Tracking Schemas
// ─────────────────────────────────────────────────────────

export const clickEventSchema = z.object({
    productId: uuidSchema,
    slug: z.string(),
    source: z.string().max(100),
    pageOrigin: z.string().max(500),
    utmSource: z.string().max(255).optional(),
    utmMedium: z.string().max(255).optional(),
    utmCampaign: z.string().max(255).optional(),
    referrer: z.string().optional(),
    userAgent: z.string().optional(),
})

// ─────────────────────────────────────────────────────────
// Collection Schemas
// ─────────────────────────────────────────────────────────

export const createCollectionSchema = z.object({
    name: z.string().min(1).max(255),
    slug: slugSchema,
    description: z.string().max(2000).optional(),
    imageUrl: z.string().url().optional(),
    isAutomatic: z.boolean().default(false),
    rules: z.record(z.unknown()).optional(),
})

export const addToCollectionSchema = z.object({
    collectionId: uuidSchema,
    productId: uuidSchema,
    sortOrder: z.number().int().min(0).default(0),
})
