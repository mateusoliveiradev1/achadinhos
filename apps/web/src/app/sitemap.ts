// ─────────────────────────────────────────────────────────
// Sitemap — Dynamic sitemap.xml
// ─────────────────────────────────────────────────────────

import type { MetadataRoute } from 'next'
import { createDb } from '@vitrio/db'
import { products, categories, brands } from '@vitrio/db'
import { eq, isNull, and } from 'drizzle-orm'

const db = createDb(process.env.DATABASE_URL!)
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const [activeProducts, activeCategories, activeBrands] = await Promise.all([
        db.query.products.findMany({
            where: and(eq(products.status, 'active'), isNull(products.deletedAt)),
            columns: { slug: true, updatedAt: true },
        }),
        db.query.categories.findMany({
            where: eq(categories.isActive, true),
            columns: { slug: true, updatedAt: true },
        }),
        db.query.brands.findMany({
            where: eq(brands.isActive, true),
            columns: { slug: true, updatedAt: true },
        }),
    ])

    const staticRoutes: MetadataRoute.Sitemap = [
        { url: siteUrl, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    ]

    const productRoutes: MetadataRoute.Sitemap = activeProducts.map((p) => ({
        url: `${siteUrl}/produto/${p.slug}`,
        lastModified: p.updatedAt,
        changeFrequency: 'daily' as const,
        priority: 0.8,
    }))

    const categoryRoutes: MetadataRoute.Sitemap = activeCategories.map((c) => ({
        url: `${siteUrl}/categoria/${c.slug}`,
        lastModified: c.updatedAt,
        changeFrequency: 'weekly' as const,
        priority: 0.9,
    }))

    const brandRoutes: MetadataRoute.Sitemap = activeBrands.map((b) => ({
        url: `${siteUrl}/marca/${b.slug}`,
        lastModified: b.updatedAt,
        changeFrequency: 'weekly' as const,
        priority: 0.7,
    }))

    return [...staticRoutes, ...categoryRoutes, ...brandRoutes, ...productRoutes]
}
