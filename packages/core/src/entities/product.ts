// ─────────────────────────────────────────────────────────
// Product Entity — Core domain object
// ─────────────────────────────────────────────────────────

import { calculateDiscount, slugify } from '@vitrio/shared'

export interface ProductProps {
    id: string
    source: string
    sourceProductId: string
    slug: string
    title: string
    shortDescription?: string | null
    longDescription?: string | null
    currentPrice: number
    originalPrice?: number | null
    currency: string
    isAvailable: boolean
    stockQuantity: number
    thumbnailUrl?: string | null
    sourceUrl: string
    affiliateUrl?: string | null
    rating?: number | null
    reviewCount: number
    status: 'draft' | 'active' | 'inactive' | 'archived'
    isFeatured: boolean
    internalScore: number
    clickCount: number
    createdAt?: string
    updatedAt?: string
}

export type CreateProductInput = Omit<
    ProductProps,
    | 'slug'
    | 'shortDescription'
    | 'longDescription'
    | 'thumbnailUrl'
    | 'affiliateUrl'
    | 'rating'
    | 'reviewCount'
    | 'status'
    | 'isFeatured'
    | 'internalScore'
    | 'clickCount'
> & {
    slug?: string
}

export class Product {
    constructor(public readonly state: ProductProps) { }

    static create(input: CreateProductInput): Product {
        return new Product({
            ...input,
            slug: input.slug ?? slugify(input.title),
            status: 'draft',
            isFeatured: false,
            internalScore: 0,
            clickCount: 0,
            reviewCount: 0,
            sourceUrl: input.sourceUrl ?? '',
        })
    }

    get id(): string {
        return this.state.id
    }

    get slug(): string {
        return this.state.slug
    }

    get discountPercent(): number {
        if (!this.state.originalPrice || this.state.originalPrice <= this.state.currentPrice) return 0
        return calculateDiscount(this.state.originalPrice, this.state.currentPrice)
    }

    get hasDiscount(): boolean {
        return this.discountPercent > 0
    }

    get isActive(): boolean {
        return this.state.status === 'active' && this.state.isAvailable
    }

    canActivate(): boolean {
        return (
            this.state.currentPrice > 0 &&
            this.state.title.length > 0 &&
            this.state.sourceUrl.length > 0
        )
    }

    activate(): Product {
        if (!this.canActivate()) {
            throw new Error('Product cannot be activated: missing required fields')
        }
        return new Product({ ...this.state, status: 'active' })
    }

    deactivate(): Product {
        return new Product({ ...this.state, status: 'inactive' })
    }

    feature(): Product {
        return new Product({ ...this.state, isFeatured: true })
    }

    unfeature(): Product {
        return new Product({ ...this.state, isFeatured: false })
    }

    updatePrice(prices: { current: number; original?: number | null }): Product {
        return new Product({
            ...this.state,
            currentPrice: prices.current,
            originalPrice: prices.original === undefined ? this.state.originalPrice : prices.original,
        })
    }

    markAsAvailable(stockQuantity: number = 1): Product {
        return new Product({ ...this.state, isAvailable: true, stockQuantity })
    }

    markAsUnavailable(): Product {
        return new Product({ ...this.state, isAvailable: false, stockQuantity: 0 })
    }

    incrementClicks(): Product {
        return new Product({ ...this.state, clickCount: this.state.clickCount + 1 })
    }
}
