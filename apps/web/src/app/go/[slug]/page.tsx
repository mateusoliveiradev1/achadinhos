// ─────────────────────────────────────────────────────────
// /go/[slug] — Redirect Route with Click Tracking
// ─────────────────────────────────────────────────────────
// All external product clicks pass through this route.
// Records the click event, then redirects to the affiliate/source URL.
// ─────────────────────────────────────────────────────────

import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { createDb } from '@vitrio/db'
import { TrackingService } from '@vitrio/core'

const db = createDb(process.env.DATABASE_URL!)

interface GoPageProps {
    params: Promise<{ slug: string }>
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function GoRedirectPage({ params, searchParams }: GoPageProps) {
    const { slug } = await params
    const query = await searchParams

    const tracking = new TrackingService(db)
    const target = await tracking.getRedirectUrl(slug)

    if (!target) {
        redirect('/')
    }

    const headersList = await headers()

    // Record the redirect event
    await tracking.recordRedirect({
        productId: target.productId,
        slug,
        targetUrl: target.targetUrl,
        referrer: headersList.get('referer') ?? undefined,
        userAgent: headersList.get('user-agent') ?? undefined,
    })

    // Record click event
    await tracking.recordClick({
        productId: target.productId,
        slug,
        source: 'redirect',
        pageOrigin: '/go/' + slug,
        utmSource: typeof query.utm_source === 'string' ? query.utm_source : undefined,
        utmMedium: typeof query.utm_medium === 'string' ? query.utm_medium : undefined,
        utmCampaign: typeof query.utm_campaign === 'string' ? query.utm_campaign : undefined,
        referrer: headersList.get('referer') ?? undefined,
        userAgent: headersList.get('user-agent') ?? undefined,
    })

    redirect(target.targetUrl)
}
