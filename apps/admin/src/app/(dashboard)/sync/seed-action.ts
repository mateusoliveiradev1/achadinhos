'use server'

import { scrapeProducts, mapScrapedProductToImport } from '@vitrio/integrations'
import { importProduct } from '@vitrio/core'
import { createDb } from '@vitrio/db'
import { validateServerEnv } from '@vitrio/config'

interface SeedResult {
    success: boolean
    processed?: number
    failed?: number
    error?: string
}

export async function seedProductsAction(
    query: string = 'ofertas do dia',
    limit: number = 10,
): Promise<SeedResult> {
    try {
        const env = validateServerEnv(process.env as Record<string, string>)
        const db = createDb(env.DATABASE_URL)

        // Step 1: Scrape real products from Mercado Livre
        const scrapedProducts = await scrapeProducts(query, limit)

        if (scrapedProducts.length === 0) {
            return { success: false, error: `Nenhum produto encontrado para "${query}"` }
        }

        // Step 2: Import each scraped product into the database
        let processed = 0
        let failed = 0

        for (const scraped of scrapedProducts) {
            const importInput = mapScrapedProductToImport(scraped)

            const result = await importProduct(importInput, { db, autoActivate: true })

            if (result.ok) {
                processed++
            } else {
                failed++
                console.error(`Failed to import ${scraped.id}: ${result.error}`)
            }
        }

        return { success: true, processed, failed }
    } catch (error) {
        console.error('Seed action failed:', error)
        return {
            success: false,
            error: error instanceof Error ? error.message : String(error),
        }
    }
}
