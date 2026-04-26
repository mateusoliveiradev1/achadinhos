// ─────────────────────────────────────────────────────────
// Catalog Contracts
// ─────────────────────────────────────────────────────────

export interface CategoryOutput {
    id: string
    slug: string
    name: string
    description: string | null
    parentId: string | null
    imageUrl: string | null
    productCount: number
    children?: CategoryOutput[]
}

export interface BrandOutput {
    id: string
    slug: string
    name: string
    logoUrl: string | null
    productCount: number
}

export interface CollectionOutput {
    id: string
    slug: string
    name: string
    description: string | null
    imageUrl: string | null
    isAutomatic: boolean
    isActive: boolean
}

export interface MarketplaceOutput {
    id: string
    slug: string
    name: string
    displayName: string
    logoUrl: string | null
    isActive: boolean
}

export type SortOption =
    | 'relevance'
    | 'price_asc'
    | 'price_desc'
    | 'discount'
    | 'most_clicked'
    | 'newest'

export interface CatalogFilters {
    categorySlug?: string
    brandSlug?: string
    marketplaceSlug?: string
    minPrice?: number
    maxPrice?: number
    minDiscount?: number
    isAvailable?: boolean
    isFeatured?: boolean
    search?: string
    sort?: SortOption
    page?: number
    pageSize?: number
}
