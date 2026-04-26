import { NextResponse } from 'next/server'
import { createDb } from '@vitrio/db'
import { CatalogService } from '@vitrio/core'
import { validateServerEnv } from '@vitrio/config'
import { env } from 'process'

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url)
        const q = searchParams.get('q')

        if (!q || q.trim().length === 0) {
            return NextResponse.json({ items: [] })
        }

        const serverEnv = validateServerEnv(env as Record<string, string>)
        const db = createDb(serverEnv.DATABASE_URL)
        const catalog = new CatalogService(db)

        // Fetch top 5 products matching the query for the live search preview
        const result = await catalog.listProducts({
            search: q,
            page: 1,
            pageSize: 5,
            sort: 'relevance'
        })

        return NextResponse.json({
            items: result.items.map(p => ({
                id: p.id,
                title: p.title,
                slug: p.slug,
                thumbnailUrl: p.thumbnailUrl,
                currentPrice: p.currentPrice,
                originalPrice: p.originalPrice,
                categoryName: p.categoryName
            }))
        })
    } catch (error) {
        console.error('Search API error:', error)
        return NextResponse.json({ items: [] }, { status: 500 })
    }
}
