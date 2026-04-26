import { z } from 'zod'
import { eq } from 'drizzle-orm'
import { publicProcedure, adminProcedure, router } from '../trpc'
import { clickEventSchema, createCollectionSchema, uuidSchema } from '@vitrio/validation'
import { CatalogService, TrackingService, CurationService } from '@vitrio/core'
import { validateServerEnv } from '@vitrio/config'
import { QueueClient } from '@vitrio/integrations'
import { syncJobs } from '@vitrio/db/schema'

export const catalogRouter = router({
    categories: publicProcedure.query(async ({ ctx }) => {
        const catalog = new CatalogService(ctx.db)
        return catalog.listCategories()
    }),

    brands: publicProcedure.query(async ({ ctx }) => {
        const catalog = new CatalogService(ctx.db)
        return catalog.listBrands()
    }),

    marketplaces: publicProcedure.query(async ({ ctx }) => {
        const catalog = new CatalogService(ctx.db)
        return catalog.listMarketplaces()
    }),

    collections: publicProcedure.query(async ({ ctx }) => {
        const catalog = new CatalogService(ctx.db)
        return catalog.listCollections()
    }),
})

export const trackingRouter = router({
    recordClick: publicProcedure.input(clickEventSchema).mutation(async ({ ctx, input }) => {
        const tracking = new TrackingService(ctx.db)
        await tracking.recordClick(input)
        return { success: true }
    }),
})

export const collectionRouter = router({
    create: adminProcedure.input(createCollectionSchema).mutation(async ({ ctx, input }) => {
        const curation = new CurationService(ctx.db)
        return curation.createCollection(input)
    }),

    list: publicProcedure.query(async ({ ctx }) => {
        const catalog = new CatalogService(ctx.db)
        return catalog.listCollections()
    }),

    getBySlug: publicProcedure
        .input(z.object({ slug: z.string() }))
        .query(async ({ ctx, input }) => {
            // TODO: Implement getCollectionBySlug with products
            return null
        }),
})

export const syncRouter = router({
    listJobs: adminProcedure
        .input(
            z.object({
                page: z.number().int().min(1).default(1),
                pageSize: z.number().int().min(1).max(100).default(20),
            }),
        )
        .query(async ({ ctx, input }) => {
            // TODO: Implement sync job listing from DB
            return { items: [], total: 0 }
        }),

    triggerSync: adminProcedure
        .input(
            z.object({
                marketplace: z.enum(['mercadolivre', 'amazon', 'shopee', 'magalu']),
                type: z.enum([
                    'full_sync',
                    'incremental_sync',
                    'price_update',
                    'availability_update',
                ]),
            }),
        )
        .mutation(async ({ ctx, input }) => {
            const env = validateServerEnv(process.env as Record<string, string>)
            const queue = new QueueClient({ token: env.QSTASH_TOKEN })

            // Enqueue Job in DB
            const [job] = await ctx.db
                .insert(syncJobs)
                .values({
                    type: input.type,
                    marketplace: input.marketplace,
                    status: 'pending',
                })
                .returning()

            if (!job) {
                throw new Error('Failed to create sync job record in database.')
            }

            // Publish to Upstash QStash
            const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL || 'http://localhost:3001'
            const webhookUrl = `${adminUrl}/api/webhooks/qstash`

            const result = await queue.publishJSON({
                url: webhookUrl,
                body: { jobId: job.id, marketplace: input.marketplace, type: input.type },
                retries: 3
            })

            if (!result.ok) {
                await ctx.db
                    .update(syncJobs)
                    .set({ status: 'failed', errorMessage: result.error.message })
                    .where(eq(syncJobs.id, job.id))
                throw new Error(`Failed to enqueue job in QStash: ${result.error.message}`)
            }

            return { jobId: job.id, messageId: result.value }
        }),
})

