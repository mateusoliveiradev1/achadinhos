// ─────────────────────────────────────────────────────────
// Mercado Livre Provider — External DTOs
// ─────────────────────────────────────────────────────────

/** Raw response from ML API /items/{id} */
export interface MLItemResponse {
    id: string
    title: string
    price: number
    original_price: number | null
    currency_id: string
    available_quantity: number
    sold_quantity: number
    condition: string
    permalink: string
    thumbnail: string
    pictures: MLPicture[]
    attributes: MLAttribute[]
    seller_id: number
    category_id: string
    status: string
    shipping: {
        free_shipping: boolean
    }
}

export interface MLPicture {
    id: string
    url: string
    secure_url: string
    size: string
    max_size: string
}

export interface MLAttribute {
    id: string
    name: string
    value_name: string | null
    attribute_group_name: string | null
}

/** Raw response from ML API /sites/MLB/search */
export interface MLSearchResponse {
    results: MLSearchResult[]
    paging: {
        total: number
        offset: number
        limit: number
    }
}

export interface MLSearchResult {
    id: string
    title: string
    price: number
    original_price: number | null
    currency_id: string
    available_quantity: number
    sold_quantity: number
    condition: string
    permalink: string
    thumbnail: string
    seller: { id: number; nickname: string }
    shipping: { free_shipping: boolean }
    attributes: MLAttribute[]
}
