// ─────────────────────────────────────────────────────────
// Mercado Livre Web Scraper — Enriched Product DTOs
// ─────────────────────────────────────────────────────────

/** Scraped product data from ML public pages */
export interface MLScrapedProduct {
    id: string                      // e.g. "MLB3414505230"
    title: string
    currentPrice: number
    originalPrice: number | null
    discountPercent: number | null
    currency: string                // "BRL"
    permalink: string               // Direct link to ML listing
    thumbnailUrl: string
    images: string[]                // All HD image URLs
    description: string | null      // Full product description
    rating: number | null           // e.g. 4.7
    reviewCount: number             // e.g. 1234
    sellerName: string | null
    sellerReputation: string | null // "green", "yellow" etc
    soldQuantity: number | null
    freeShipping: boolean
    condition: string | null        // "new", "used"
    categoryPath: string | null     // Breadcrumb category
    attributes: { key: string; value: string }[]
}

/** Search result item extracted from ML search pages */
export interface MLSearchPageItem {
    id: string
    title: string
    price: number
    originalPrice: number | null
    permalink: string
    thumbnailUrl: string
    freeShipping: boolean
    sellerName: string | null
}
