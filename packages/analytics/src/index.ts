// ─────────────────────────────────────────────────────────
// Analytics — Event definitions and tracking helpers
// ─────────────────────────────────────────────────────────

import { createLogger } from '@vitrio/shared'

const logger = createLogger('analytics')

export type AnalyticsEvent =
    | { type: 'product_view'; productId: string; slug: string; source: string }
    | { type: 'product_click'; productId: string; slug: string; destination: string }
    | { type: 'search'; query: string; resultCount: number }
    | { type: 'filter_applied'; filters: Record<string, unknown> }
    | { type: 'collection_view'; collectionSlug: string }
    | { type: 'category_view'; categorySlug: string }
    | { type: 'redirect'; productId: string; targetUrl: string }

export function trackEvent(event: AnalyticsEvent): void {
    logger.info('Event tracked', { event })
    // TODO: Send to analytics service (Upstash, internal DB, or external provider)
}

export function extractUtmParams(
    searchParams: URLSearchParams,
): Record<string, string | undefined> {
    return {
        utmSource: searchParams.get('utm_source') ?? undefined,
        utmMedium: searchParams.get('utm_medium') ?? undefined,
        utmCampaign: searchParams.get('utm_campaign') ?? undefined,
        utmTerm: searchParams.get('utm_term') ?? undefined,
        utmContent: searchParams.get('utm_content') ?? undefined,
    }
}
