// ─────────────────────────────────────────────────────────
// Product Contracts — Shared input/output types
// ─────────────────────────────────────────────────────────

export interface ProductOutput {
    id: string
    slug: string
    source: string
    sourceProductId: string
    title: string
    shortDescription: string | null
    currentPrice: number
    originalPrice: number | null
    discountPercent: number | null
    currency: string
    isAvailable: boolean
    thumbnailUrl: string | null
    rating: number | null
    reviewCount: number
    isFeatured: boolean
    categorySlug: string | null
    categoryName: string | null
    brandSlug: string | null
    brandName: string | null
    sellerName: string | null
    marketplaceName: string | null
    status: 'draft' | 'active' | 'inactive' | 'archived'
    createdAt: string
    updatedAt: string
}

export interface ProductDetailOutput extends ProductOutput {
    longDescription: string | null
    sourceUrl: string
    affiliateUrl: string | null
    stockQuantity: number | null
    internalScore: number
    clickCount: number
    seoTitle: string | null
    seoDescription: string | null
    images: ProductImageOutput[]
    variants: ProductVariantOutput[]
    attributes: ProductAttributeOutput[]
}

export interface ProductImageOutput {
    id: string
    url: string
    altText: string | null
    width: number | null
    height: number | null
    isPrimary: boolean
    sortOrder: number
}

export interface ProductVariantOutput {
    id: string
    name: string
    value: string
    price: number | null
    isAvailable: boolean
}

export interface ProductAttributeOutput {
    key: string
    value: string
    group: string | null
}

export interface ProductListOutput {
    items: ProductOutput[]
    total: number
    page: number
    pageSize: number
    totalPages: number
}
