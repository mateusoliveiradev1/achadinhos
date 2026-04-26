import { z } from 'zod'
import { publicProcedure, adminProcedure, router } from '../trpc'
import { productFilterSchema, uuidSchema } from '@vitrio/validation'
import { CatalogService } from '@vitrio/core'
import { CurationService } from '@vitrio/core'

export const productRouter = router({
    list: publicProcedure.input(productFilterSchema).query(async ({ ctx, input }) => {
        const catalog = new CatalogService(ctx.db)
        return catalog.listProducts(input)
    }),

    getBySlug: publicProcedure
        .input(z.object({ slug: z.string() }))
        .query(async ({ ctx, input }) => {
            const catalog = new CatalogService(ctx.db)
            return catalog.getProductBySlug(input.slug)
        }),

    getById: publicProcedure
        .input(z.object({ id: uuidSchema }))
        .query(async ({ ctx, input }) => {
            const catalog = new CatalogService(ctx.db)
            return catalog.getProductBySlug(input.id) // TODO: add getById method
        }),

    toggleFeatured: adminProcedure
        .input(z.object({ id: uuidSchema, isFeatured: z.boolean() }))
        .mutation(async ({ ctx, input }) => {
            const curation = new CurationService(ctx.db)
            await curation.toggleFeatured(input.id, input.isFeatured)
            return { success: true }
        }),

    updateStatus: adminProcedure
        .input(
            z.object({
                id: uuidSchema,
                status: z.enum(['draft', 'active', 'inactive', 'archived']),
            }),
        )
        .mutation(async ({ ctx, input }) => {
            const curation = new CurationService(ctx.db)
            await curation.updateStatus(input.id, input.status)
            return { success: true }
        }),
})
