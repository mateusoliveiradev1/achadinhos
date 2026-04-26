// ─────────────────────────────────────────────────────────
// Collection Assignment Service (Smart Collections)
// ─────────────────────────────────────────────────────────

import type { Database } from '@vitrio/db'
import { productCollections, productCollectionItems } from '@vitrio/db'
import { eq } from 'drizzle-orm'
import { createLogger } from '@vitrio/shared'

const logger = createLogger('collection-assignment')

export interface CollectionRule {
    minDiscountPercent?: number
    maxPrice?: number
    minPrice?: number
    keyword?: string
    marketplace?: string
}

export class CollectionAssignmentService {
    constructor(private db: Database) { }

    async assignSmartCollections(productState: {
        id: string
        title: string
        currentPrice: number | string
        discountPercent?: number | null
        source?: string
    }): Promise<void> {
        try {
            const autoCollections = await this.db
                .select()
                .from(productCollections)
                .where(eq(productCollections.isAutomatic, true))

            if (!autoCollections.length) return

            for (const collection of autoCollections) {
                if (!collection.rules) continue

                const rules = collection.rules as CollectionRule
                let isMatch = true

                const price = Number(productState.currentPrice)
                const discount = productState.discountPercent ?? 0

                if (rules.minDiscountPercent && discount < rules.minDiscountPercent) {
                    isMatch = false
                }

                if (isMatch && rules.maxPrice && price > rules.maxPrice) {
                    isMatch = false
                }

                if (isMatch && rules.minPrice && price < rules.minPrice) {
                    isMatch = false
                }

                if (isMatch && rules.marketplace && productState.source !== rules.marketplace) {
                    isMatch = false
                }

                if (isMatch && rules.keyword) {
                    const searchString = productState.title.toLowerCase()
                    if (!searchString.includes(rules.keyword.toLowerCase())) {
                        isMatch = false
                    }
                }

                if (isMatch) {
                    await this.db
                        .insert(productCollectionItems)
                        .values({
                            collectionId: collection.id,
                            productId: productState.id,
                        })
                        .onConflictDoNothing()

                    logger.info('Auto-assigned product to collection', {
                        productId: productState.id,
                        collectionSlug: collection.slug
                    })
                }
            }
        } catch (error) {
            logger.error('Failed to assign smart collections', {
                error: String(error),
                productId: productState.id
            })
        }
    }
}
