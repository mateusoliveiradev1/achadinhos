// ─────────────────────────────────────────────────────────
// Provider Contract — Interface for all marketplace integrations
// ─────────────────────────────────────────────────────────

import type { ProductImportInput } from '@vitrio/validation'
import type { Result } from '@vitrio/shared'

export interface ProviderSearchParams {
    query?: string
    categoryId?: string
    limit?: number
    offset?: number
}

export interface ProviderProduct {
    sourceProductId: string
    title: string
    price: number
    originalPrice?: number
    currency: string
    thumbnailUrl?: string
    sourceUrl: string
    isAvailable: boolean
    rating?: number
    reviewCount?: number
    sellerName?: string
    sellerExternalId?: string
    brandName?: string
    categoryName?: string
    images?: { url: string; altText?: string }[]
    attributes?: { key: string; value: string; group?: string }[]
}

export interface MarketplaceProvider {
    readonly name: string
    readonly slug: string

    /** Search for products with optional filters */
    searchProducts(params: ProviderSearchParams): Promise<Result<ProviderProduct[], Error>>

    /** Get a single product by its external ID */
    getProduct(externalId: string): Promise<Result<ProviderProduct | null, Error>>

    /** Map external product to import input */
    toImportInput(product: ProviderProduct): ProductImportInput
}
