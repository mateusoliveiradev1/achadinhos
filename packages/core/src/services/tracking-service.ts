// ─────────────────────────────────────────────────────────
// Tracking Service — Click recording and redirect logic
// ─────────────────────────────────────────────────────────

import type { Database } from '@vitrio/db'
import { products, productClicks, redirectEvents, affiliateLinks } from '@vitrio/db'
import { eq, sql } from 'drizzle-orm'
import type { ClickEvent, RedirectEvent } from '@vitrio/contracts'
import { createLogger } from '@vitrio/shared'

const logger = createLogger('tracking')

export class TrackingService {
    constructor(private db: Database) { }

    async recordClick(event: ClickEvent): Promise<void> {
        try {
            await this.db.insert(productClicks).values({
                productId: event.productId,
                slug: event.slug,
                source: event.source,
                pageOrigin: event.pageOrigin,
                utmSource: event.utmSource,
                utmMedium: event.utmMedium,
                utmCampaign: event.utmCampaign,
                referrer: event.referrer,
                userAgent: event.userAgent,
            })

            // Increment click counter on product
            await this.db
                .update(products)
                .set({ clickCount: sql`${products.clickCount} + 1` })
                .where(eq(products.id, event.productId))

            logger.info('Click recorded', { productId: event.productId, slug: event.slug })
        } catch (error) {
            logger.error('Failed to record click', { error: String(error), productId: event.productId })
        }
    }

    async recordRedirect(event: RedirectEvent): Promise<void> {
        try {
            await this.db.insert(redirectEvents).values({
                productId: event.productId,
                slug: event.slug,
                targetUrl: event.targetUrl,
                affiliateLinkId: event.affiliateLinkId,
                referrer: event.referrer,
                userAgent: event.userAgent,
            })

            logger.info('Redirect recorded', { productId: event.productId, targetUrl: event.targetUrl })
        } catch (error) {
            logger.error('Failed to record redirect', { error: String(error) })
        }
    }

    async getRedirectUrl(slug: string): Promise<{ productId: string; targetUrl: string } | null> {
        const product = await this.db.query.products.findFirst({
            where: eq(products.slug, slug),
            columns: { id: true, affiliateUrl: true, sourceUrl: true, source: true },
        })

        if (!product) return null

        let finalUrl = product.affiliateUrl ?? product.sourceUrl

        // Just-in-time Affiliate Link Injection
        if (!product.affiliateUrl) {
            try {
                const urlObj = new URL(finalUrl)

                if (product.source === 'mercadolivre' && process.env.ML_AFFILIATE_ID) {
                    urlObj.searchParams.set('campaign_id', process.env.ML_AFFILIATE_ID)
                    finalUrl = urlObj.toString()
                } else if (product.source === 'amazon' && process.env.AMAZON_AFFILIATE_ID) {
                    urlObj.searchParams.set('tag', process.env.AMAZON_AFFILIATE_ID)
                    finalUrl = urlObj.toString()
                } else if (product.source === 'shopee' && process.env.SHOPEE_AFFILIATE_ID) {
                    urlObj.searchParams.set('affiliate_id', process.env.SHOPEE_AFFILIATE_ID)
                    finalUrl = urlObj.toString()
                }
            } catch (e) {
                logger.warn('Failed to parse and inject affiliate tag into URL', { url: finalUrl })
            }
        }

        return {
            productId: product.id,
            targetUrl: finalUrl,
        }
    }
}
