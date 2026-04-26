import { NextResponse, type NextRequest } from 'next/server'
import { createLogger } from '@vitrio/shared'
import { createDb } from '@vitrio/db'
import { syncJobs } from '@vitrio/db/schema'
import { eq } from 'drizzle-orm'
import { importProduct } from '@vitrio/core'
import { scrapeProducts, mapScrapedProductToImport } from '@vitrio/integrations'
import { validateServerEnv } from '@vitrio/config'

const logger = createLogger('qstash-webhook')

export async function POST(req: NextRequest) {
    try {
        const env = validateServerEnv(process.env as Record<string, string>)
        const db = createDb(env.DATABASE_URL)

        const body = await req.json()
        const { jobId, marketplace, query = 'iphone', limit = 10 } = body

        if (!jobId || !marketplace) {
            return NextResponse.json({ error: 'Missing jobId or marketplace' }, { status: 400 })
        }

        logger.info(`Processando job [${jobId}] via QStash webhook...`)

        // Start processing
        await db.update(syncJobs).set({ status: 'running', startedAt: new Date() }).where(eq(syncJobs.id, jobId))

        // Note: For a robust system we would dispatch individual jobs inside QStash for EACH product.
        // But since this is a MVP, we will fetch ML and import synchronously within this Edge Function/Route.
        // As long as it's below Vercel's timeout (usually 10-60s on hobby), it's fine, but Next.js App router handles this asynchronously better.

        if (marketplace === 'mercadolivre') {
            logger.info(`Starting ML scraping for query: "${query}" with limit: ${limit}`)

            const scrapedProducts = await scrapeProducts(query, limit)

            if (scrapedProducts.length === 0) {
                logger.warn('Nenhum produto encontrado pelo scraper do ML')
                await db.update(syncJobs)
                    .set({ status: 'failed', errorMessage: 'Scraper didn\'t find any products', completedAt: new Date() })
                    .where(eq(syncJobs.id, jobId))

                return NextResponse.json({ error: 'No products scraped' }, { status: 404 })
            }

            let successCount = 0
            let errorCount = 0

            // Update total items
            await db.update(syncJobs).set({ totalItems: scrapedProducts.length }).where(eq(syncJobs.id, jobId))

            for (const scraped of scrapedProducts) {
                try {
                    const input = mapScrapedProductToImport(scraped)
                    const res = await importProduct(input, { db, autoActivate: true })
                    if (res.ok) successCount++
                    else errorCount++
                } catch (error) {
                    errorCount++
                }
            }

            // Mark completed
            await db.update(syncJobs)
                .set({
                    status: 'completed',
                    processedItems: successCount,
                    failedItems: errorCount,
                    completedAt: new Date()
                })
                .where(eq(syncJobs.id, jobId))

            return NextResponse.json({ success: true, processed: successCount, failed: errorCount })
        }

        return NextResponse.json({ error: 'Unsupported marketplace' }, { status: 400 })

    } catch (error) {
        logger.error('Erro catastrofico no webhook do QStash', { error })
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
