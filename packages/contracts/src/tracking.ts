// ─────────────────────────────────────────────────────────
// Tracking Contracts
// ─────────────────────────────────────────────────────────

export interface ClickEvent {
    productId: string
    slug: string
    source: string
    pageOrigin: string
    utmSource?: string
    utmMedium?: string
    utmCampaign?: string
    referrer?: string
    userAgent?: string
}

export interface RedirectEvent {
    productId: string
    slug: string
    targetUrl: string
    affiliateLinkId?: string
    referrer?: string
    userAgent?: string
}
