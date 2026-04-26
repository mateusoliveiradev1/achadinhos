// ─────────────────────────────────────────────────────────
// Curation Service — Admin operations for product management
// ─────────────────────────────────────────────────────────

import type { Database } from '@vitrio/db'
import { products, productCollections, productCollectionItems } from '@vitrio/db'
import { eq, like, desc, asc, and, ilike, or } from 'drizzle-orm'
import { slugify } from '@vitrio/shared'

export class CurationService {
    constructor(private db: Database) { }

    async toggleFeatured(productId: string, isFeatured: boolean): Promise<void> {
        await this.db
            .update(products)
            .set({ isFeatured, updatedAt: new Date() })
            .where(eq(products.id, productId))
    }

    async updateStatus(
        productId: string,
        status: 'draft' | 'active' | 'inactive' | 'archived',
    ): Promise<void> {
        await this.db
            .update(products)
            .set({ status, updatedAt: new Date() })
            .where(eq(products.id, productId))
    }

    async createCollection(input: {
        name: string
        slug?: string
        description?: string
        imageUrl?: string
        isAutomatic?: boolean
        rules?: Record<string, unknown>
    }): Promise<{ id: string; slug: string }> {
        const slug = input.slug ?? slugify(input.name)

        const [result] = await this.db
            .insert(productCollections)
            .values({
                name: input.name,
                slug,
                description: input.description,
                imageUrl: input.imageUrl,
                isAutomatic: input.isAutomatic ?? false,
                rules: input.rules,
            })
            .returning({ id: productCollections.id, slug: productCollections.slug })

        return result!
    }

    async addToCollection(collectionId: string, productId: string, sortOrder = 0): Promise<void> {
        await this.db
            .insert(productCollectionItems)
            .values({ collectionId, productId, sortOrder })
            .onConflictDoNothing()
    }

    async listProductsForCuration(opts: {
        page?: number
        pageSize?: number
        status?: 'draft' | 'active' | 'inactive' | 'archived'
        search?: string
    }) {
        const page = opts.page && opts.page > 0 ? opts.page : 1
        const pageSize = opts.pageSize && opts.pageSize > 0 ? opts.pageSize : 50
        const offset = (page - 1) * pageSize

        const conditions = []

        if (opts.status) {
            conditions.push(eq(products.status, opts.status))
        }

        if (opts.search) {
            conditions.push(
                or(
                    ilike(products.title, `%${opts.search}%`),
                    ilike(products.sourceProductId, `%${opts.search}%`)
                )
            )
        }

        const items = await this.db.select()
            .from(products)
            .where(and(...conditions))
            .orderBy(desc(products.createdAt))
            .limit(pageSize)
            .offset(offset)

        // For simplicity in the admin interface, just returning basic counts
        // In highly scalable environments we'd cache this or use a separate counter
        const totalResult = await this.db.select({ id: products.id }).from(products).where(and(...conditions))
        const total = totalResult.length

        return {
            items,
            total,
            page,
            pageSize,
            totalPages: Math.ceil(total / pageSize)
        }
    }
}
