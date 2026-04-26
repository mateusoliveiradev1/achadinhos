// ─────────────────────────────────────────────────────────
// Vitrio — Drizzle Schema
// Complete data model for the catalog, ingestion,
// curation, monetization, and SEO engines.
// ─────────────────────────────────────────────────────────

import { relations } from 'drizzle-orm'
import {
    boolean,
    decimal,
    index,
    integer,
    jsonb,
    pgEnum,
    pgTable,
    primaryKey,
    text,
    timestamp,
    uniqueIndex,
    uuid,
    varchar,
} from 'drizzle-orm/pg-core'

// ───── Enums ─────

export const marketplaceEnum = pgEnum('marketplace', [
    'mercadolivre',
    'amazon',
    'shopee',
    'magalu',
])

export const productStatusEnum = pgEnum('product_status', [
    'draft',
    'active',
    'inactive',
    'archived',
])

export const syncJobStatusEnum = pgEnum('sync_job_status', [
    'pending',
    'running',
    'completed',
    'failed',
    'cancelled',
])

export const syncJobTypeEnum = pgEnum('sync_job_type', [
    'full_sync',
    'incremental_sync',
    'price_update',
    'availability_update',
    'single_import',
    'batch_import',
    'reprocess',
])

// ───── Auth & Users ─────

export const users = pgTable('users', {
    id: uuid('id').primaryKey().defaultRandom(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    name: varchar('name', { length: 255 }),
    passwordHash: text('password_hash'),
    role: varchar('role', { length: 50 }).notNull().default('admin'),
    avatarUrl: text('avatar_url'),
    isActive: boolean('is_active').notNull().default(true),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})

export const sessions = pgTable('sessions', {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    token: text('token').notNull().unique(),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

// ───── Marketplaces ─────

export const marketplaces = pgTable('marketplaces', {
    id: uuid('id').primaryKey().defaultRandom(),
    slug: varchar('slug', { length: 50 }).notNull().unique(),
    name: varchar('name', { length: 100 }).notNull(),
    displayName: varchar('display_name', { length: 100 }).notNull(),
    logoUrl: text('logo_url'),
    baseUrl: text('base_url'),
    affiliateBaseUrl: text('affiliate_base_url'),
    isActive: boolean('is_active').notNull().default(true),
    config: jsonb('config').$type<Record<string, unknown>>(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})

// ───── Categories ─────

export const categories = pgTable(
    'categories',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        slug: varchar('slug', { length: 255 }).notNull(),
        name: varchar('name', { length: 255 }).notNull(),
        description: text('description'),
        parentId: uuid('parent_id'),
        iconUrl: text('icon_url'),
        imageUrl: text('image_url'),
        sortOrder: integer('sort_order').notNull().default(0),
        isActive: boolean('is_active').notNull().default(true),
        productCount: integer('product_count').notNull().default(0),
        seoTitle: varchar('seo_title', { length: 255 }),
        seoDescription: text('seo_description'),
        createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
        updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    },
    (table) => [
        uniqueIndex('categories_slug_idx').on(table.slug),
        index('categories_parent_idx').on(table.parentId),
    ],
)

// ───── Brands ─────

export const brands = pgTable(
    'brands',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        slug: varchar('slug', { length: 255 }).notNull().unique(),
        name: varchar('name', { length: 255 }).notNull(),
        logoUrl: text('logo_url'),
        description: text('description'),
        isActive: boolean('is_active').notNull().default(true),
        productCount: integer('product_count').notNull().default(0),
        createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
        updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    },
    (table) => [uniqueIndex('brands_slug_idx').on(table.slug)],
)

// ───── Sellers ─────

export const sellers = pgTable(
    'sellers',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        externalId: varchar('external_id', { length: 255 }),
        marketplace: marketplaceEnum('marketplace').notNull(),
        name: varchar('name', { length: 255 }).notNull(),
        slug: varchar('slug', { length: 255 }),
        rating: decimal('rating', { precision: 3, scale: 2 }),
        totalSales: integer('total_sales'),
        isOfficialStore: boolean('is_official_store').notNull().default(false),
        profileUrl: text('profile_url'),
        createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
        updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    },
    (table) => [
        uniqueIndex('sellers_source_idx').on(table.externalId, table.marketplace),
    ],
)

// ───── Products (Core Catalog) ─────

export const products = pgTable(
    'products',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        slug: varchar('slug', { length: 500 }).notNull(),
        source: marketplaceEnum('source').notNull(),
        sourceProductId: varchar('source_product_id', { length: 255 }).notNull(),
        title: varchar('title', { length: 500 }).notNull(),
        shortDescription: text('short_description'),
        longDescription: text('long_description'),
        categoryId: uuid('category_id').references(() => categories.id),
        brandId: uuid('brand_id').references(() => brands.id),
        sellerId: uuid('seller_id').references(() => sellers.id),
        marketplaceId: uuid('marketplace_id').references(() => marketplaces.id),

        // Pricing
        currentPrice: decimal('current_price', { precision: 12, scale: 2 }).notNull(),
        originalPrice: decimal('original_price', { precision: 12, scale: 2 }),
        discountPercent: integer('discount_percent'),
        currency: varchar('currency', { length: 3 }).notNull().default('BRL'),

        // Availability
        isAvailable: boolean('is_available').notNull().default(true),
        stockQuantity: integer('stock_quantity'),

        // Reviews
        rating: decimal('rating', { precision: 3, scale: 2 }),
        reviewCount: integer('review_count').notNull().default(0),

        // Images
        thumbnailUrl: text('thumbnail_url'),

        // URLs
        sourceUrl: text('source_url').notNull(),
        affiliateUrl: text('affiliate_url'),

        // Internal
        status: productStatusEnum('status').notNull().default('draft'),
        isFeatured: boolean('is_featured').notNull().default(false),
        internalScore: integer('internal_score').notNull().default(0),
        clickCount: integer('click_count').notNull().default(0),

        // SEO
        seoTitle: varchar('seo_title', { length: 255 }),
        seoDescription: text('seo_description'),

        // Audit
        lastSyncedAt: timestamp('last_synced_at', { withTimezone: true }),
        deletedAt: timestamp('deleted_at', { withTimezone: true }),
        createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
        updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    },
    (table) => [
        uniqueIndex('products_source_unique').on(table.source, table.sourceProductId),
        uniqueIndex('products_slug_idx').on(table.slug),
        index('products_category_idx').on(table.categoryId),
        index('products_brand_idx').on(table.brandId),
        index('products_status_idx').on(table.status),
        index('products_featured_idx').on(table.isFeatured),
        index('products_price_idx').on(table.currentPrice),
        index('products_score_idx').on(table.internalScore),
        index('products_created_idx').on(table.createdAt),
    ],
)

// ───── Product Images ─────

export const productImages = pgTable(
    'product_images',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        productId: uuid('product_id')
            .notNull()
            .references(() => products.id, { onDelete: 'cascade' }),
        url: text('url').notNull(),
        altText: varchar('alt_text', { length: 500 }),
        width: integer('width'),
        height: integer('height'),
        sortOrder: integer('sort_order').notNull().default(0),
        isPrimary: boolean('is_primary').notNull().default(false),
        createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    },
    (table) => [index('product_images_product_idx').on(table.productId)],
)

// ───── Product Variants ─────

export const productVariants = pgTable(
    'product_variants',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        productId: uuid('product_id')
            .notNull()
            .references(() => products.id, { onDelete: 'cascade' }),
        name: varchar('name', { length: 255 }).notNull(),
        value: varchar('value', { length: 255 }).notNull(),
        price: decimal('price', { precision: 12, scale: 2 }),
        isAvailable: boolean('is_available').notNull().default(true),
        sourceVariantId: varchar('source_variant_id', { length: 255 }),
        imageUrl: text('image_url'),
        createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    },
    (table) => [index('product_variants_product_idx').on(table.productId)],
)

// ───── Product Attributes (Flexible) ─────

export const productAttributes = pgTable(
    'product_attributes',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        productId: uuid('product_id')
            .notNull()
            .references(() => products.id, { onDelete: 'cascade' }),
        key: varchar('key', { length: 255 }).notNull(),
        value: text('value').notNull(),
        group: varchar('group', { length: 100 }),
        sortOrder: integer('sort_order').notNull().default(0),
    },
    (table) => [
        index('product_attributes_product_idx').on(table.productId),
        uniqueIndex('product_attributes_unique').on(table.productId, table.key),
    ],
)

// ───── Price Snapshots ─────

export const productPriceSnapshots = pgTable(
    'product_price_snapshots',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        productId: uuid('product_id')
            .notNull()
            .references(() => products.id, { onDelete: 'cascade' }),
        price: decimal('price', { precision: 12, scale: 2 }).notNull(),
        originalPrice: decimal('original_price', { precision: 12, scale: 2 }),
        currency: varchar('currency', { length: 3 }).notNull().default('BRL'),
        capturedAt: timestamp('captured_at', { withTimezone: true }).notNull().defaultNow(),
    },
    (table) => [
        index('price_snapshots_product_idx').on(table.productId),
        index('price_snapshots_captured_idx').on(table.capturedAt),
    ],
)

// ───── Availability Snapshots ─────

export const productAvailabilitySnapshots = pgTable(
    'product_availability_snapshots',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        productId: uuid('product_id')
            .notNull()
            .references(() => products.id, { onDelete: 'cascade' }),
        isAvailable: boolean('is_available').notNull(),
        stockQuantity: integer('stock_quantity'),
        capturedAt: timestamp('captured_at', { withTimezone: true }).notNull().defaultNow(),
    },
    (table) => [
        index('availability_snapshots_product_idx').on(table.productId),
    ],
)

// ───── Click Tracking ─────

export const productClicks = pgTable(
    'product_clicks',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        productId: uuid('product_id')
            .notNull()
            .references(() => products.id, { onDelete: 'cascade' }),
        slug: varchar('slug', { length: 500 }),
        source: varchar('source', { length: 100 }),
        pageOrigin: varchar('page_origin', { length: 500 }),
        utmSource: varchar('utm_source', { length: 255 }),
        utmMedium: varchar('utm_medium', { length: 255 }),
        utmCampaign: varchar('utm_campaign', { length: 255 }),
        referrer: text('referrer'),
        userAgent: text('user_agent'),
        ipHash: varchar('ip_hash', { length: 64 }),
        clickedAt: timestamp('clicked_at', { withTimezone: true }).notNull().defaultNow(),
    },
    (table) => [
        index('product_clicks_product_idx').on(table.productId),
        index('product_clicks_date_idx').on(table.clickedAt),
    ],
)

// ───── Redirect Events ─────

export const redirectEvents = pgTable(
    'redirect_events',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        productId: uuid('product_id').references(() => products.id),
        slug: varchar('slug', { length: 500 }).notNull(),
        targetUrl: text('target_url').notNull(),
        affiliateLinkId: uuid('affiliate_link_id').references(() => affiliateLinks.id),
        referrer: text('referrer'),
        userAgent: text('user_agent'),
        redirectedAt: timestamp('redirected_at', { withTimezone: true }).notNull().defaultNow(),
    },
    (table) => [index('redirect_events_product_idx').on(table.productId)],
)

// ───── Collections ─────

export const productCollections = pgTable(
    'product_collections',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        slug: varchar('slug', { length: 255 }).notNull().unique(),
        name: varchar('name', { length: 255 }).notNull(),
        description: text('description'),
        imageUrl: text('image_url'),
        isAutomatic: boolean('is_automatic').notNull().default(false),
        rules: jsonb('rules').$type<Record<string, unknown>>(),
        sortOrder: integer('sort_order').notNull().default(0),
        isActive: boolean('is_active').notNull().default(true),
        seoTitle: varchar('seo_title', { length: 255 }),
        seoDescription: text('seo_description'),
        createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
        updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    },
)

export const productCollectionItems = pgTable(
    'product_collection_items',
    {
        collectionId: uuid('collection_id')
            .notNull()
            .references(() => productCollections.id, { onDelete: 'cascade' }),
        productId: uuid('product_id')
            .notNull()
            .references(() => products.id, { onDelete: 'cascade' }),
        sortOrder: integer('sort_order').notNull().default(0),
        addedAt: timestamp('added_at', { withTimezone: true }).notNull().defaultNow(),
    },
    (table) => [
        primaryKey({ columns: [table.collectionId, table.productId] }),
    ],
)

// ───── Featured Slots ─────

export const featuredSlots = pgTable('featured_slots', {
    id: uuid('id').primaryKey().defaultRandom(),
    slotKey: varchar('slot_key', { length: 100 }).notNull(),
    productId: uuid('product_id').references(() => products.id, { onDelete: 'set null' }),
    collectionId: uuid('collection_id').references(() => productCollections.id, {
        onDelete: 'set null',
    }),
    title: varchar('title', { length: 255 }),
    subtitle: text('subtitle'),
    sortOrder: integer('sort_order').notNull().default(0),
    isActive: boolean('is_active').notNull().default(true),
    startsAt: timestamp('starts_at', { withTimezone: true }),
    endsAt: timestamp('ends_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})

// ───── Sync Jobs ─────

export const syncJobs = pgTable(
    'sync_jobs',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        type: syncJobTypeEnum('type').notNull(),
        marketplace: marketplaceEnum('marketplace').notNull(),
        status: syncJobStatusEnum('status').notNull().default('pending'),
        totalItems: integer('total_items').notNull().default(0),
        processedItems: integer('processed_items').notNull().default(0),
        failedItems: integer('failed_items').notNull().default(0),
        metadata: jsonb('metadata').$type<Record<string, unknown>>(),
        errorMessage: text('error_message'),
        startedAt: timestamp('started_at', { withTimezone: true }),
        completedAt: timestamp('completed_at', { withTimezone: true }),
        createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    },
    (table) => [
        index('sync_jobs_status_idx').on(table.status),
        index('sync_jobs_marketplace_idx').on(table.marketplace),
        index('sync_jobs_created_idx').on(table.createdAt),
    ],
)

export const syncJobLogs = pgTable(
    'sync_job_logs',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        jobId: uuid('job_id')
            .notNull()
            .references(() => syncJobs.id, { onDelete: 'cascade' }),
        level: varchar('level', { length: 20 }).notNull().default('info'),
        message: text('message').notNull(),
        context: jsonb('context').$type<Record<string, unknown>>(),
        createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    },
    (table) => [index('sync_job_logs_job_idx').on(table.jobId)],
)

// ───── Affiliate Links ─────

export const affiliateLinks = pgTable(
    'affiliate_links',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        productId: uuid('product_id')
            .notNull()
            .references(() => products.id, { onDelete: 'cascade' }),
        marketplace: marketplaceEnum('marketplace').notNull(),
        originalUrl: text('original_url').notNull(),
        affiliateUrl: text('affiliate_url').notNull(),
        affiliateTag: varchar('affiliate_tag', { length: 100 }),
        isActive: boolean('is_active').notNull().default(true),
        clickCount: integer('click_count').notNull().default(0),
        lastClickedAt: timestamp('last_clicked_at', { withTimezone: true }),
        createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
        updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    },
    (table) => [index('affiliate_links_product_idx').on(table.productId)],
)

// ───── SEO Landing Pages ─────

export const seoLandingPages = pgTable(
    'seo_landing_pages',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        slug: varchar('slug', { length: 500 }).notNull().unique(),
        type: varchar('type', { length: 50 }).notNull(), // e.g. 'price-range', 'ranking', 'editorial'
        title: varchar('title', { length: 255 }).notNull(),
        heading: varchar('heading', { length: 255 }),
        description: text('description'),
        content: text('content'),
        filterRules: jsonb('filter_rules').$type<Record<string, unknown>>(),
        isActive: boolean('is_active').notNull().default(true),
        seoTitle: varchar('seo_title', { length: 255 }),
        seoDescription: text('seo_description'),
        createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
        updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
    },
    (table) => [
        uniqueIndex('seo_pages_slug_idx').on(table.slug),
        index('seo_pages_type_idx').on(table.type),
    ],
)

// ───── Sync Cursors ─────

export const syncCursors = pgTable('sync_cursors', {
    id: uuid('id').primaryKey().defaultRandom(),
    marketplace: marketplaceEnum('marketplace').notNull(),
    cursorKey: varchar('cursor_key', { length: 255 }).notNull(),
    cursorValue: text('cursor_value').notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
})

// ─────────────────────────────────────────────────────────
// Relations
// ─────────────────────────────────────────────────────────

export const usersRelations = relations(users, ({ many }) => ({
    sessions: many(sessions),
}))

export const sessionsRelations = relations(sessions, ({ one }) => ({
    user: one(users, { fields: [sessions.userId], references: [users.id] }),
}))

export const categoriesRelations = relations(categories, ({ one, many }) => ({
    parent: one(categories, {
        fields: [categories.parentId],
        references: [categories.id],
        relationName: 'parentChild',
    }),
    children: many(categories, { relationName: 'parentChild' }),
    products: many(products),
}))

export const productsRelations = relations(products, ({ one, many }) => ({
    category: one(categories, { fields: [products.categoryId], references: [categories.id] }),
    brand: one(brands, { fields: [products.brandId], references: [brands.id] }),
    seller: one(sellers, { fields: [products.sellerId], references: [sellers.id] }),
    marketplace: one(marketplaces, {
        fields: [products.marketplaceId],
        references: [marketplaces.id],
    }),
    images: many(productImages),
    variants: many(productVariants),
    attributes: many(productAttributes),
    priceSnapshots: many(productPriceSnapshots),
    availabilitySnapshots: many(productAvailabilitySnapshots),
    clicks: many(productClicks),
    affiliateLinks: many(affiliateLinks),
}))

export const productImagesRelations = relations(productImages, ({ one }) => ({
    product: one(products, { fields: [productImages.productId], references: [products.id] }),
}))

export const productVariantsRelations = relations(productVariants, ({ one }) => ({
    product: one(products, { fields: [productVariants.productId], references: [products.id] }),
}))

export const productAttributesRelations = relations(productAttributes, ({ one }) => ({
    product: one(products, { fields: [productAttributes.productId], references: [products.id] }),
}))

export const productPriceSnapshotsRelations = relations(productPriceSnapshots, ({ one }) => ({
    product: one(products, {
        fields: [productPriceSnapshots.productId],
        references: [products.id],
    }),
}))

export const productClicksRelations = relations(productClicks, ({ one }) => ({
    product: one(products, { fields: [productClicks.productId], references: [products.id] }),
}))

export const productCollectionsRelations = relations(productCollections, ({ many }) => ({
    items: many(productCollectionItems),
}))

export const productCollectionItemsRelations = relations(productCollectionItems, ({ one }) => ({
    collection: one(productCollections, {
        fields: [productCollectionItems.collectionId],
        references: [productCollections.id],
    }),
    product: one(products, {
        fields: [productCollectionItems.productId],
        references: [products.id],
    }),
}))

export const syncJobsRelations = relations(syncJobs, ({ many }) => ({
    logs: many(syncJobLogs),
}))

export const syncJobLogsRelations = relations(syncJobLogs, ({ one }) => ({
    job: one(syncJobs, { fields: [syncJobLogs.jobId], references: [syncJobs.id] }),
}))

export const affiliateLinksRelations = relations(affiliateLinks, ({ one }) => ({
    product: one(products, { fields: [affiliateLinks.productId], references: [products.id] }),
}))

export const brandsRelations = relations(brands, ({ many }) => ({
    products: many(products),
}))

export const sellersRelations = relations(sellers, ({ many }) => ({
    products: many(products),
}))
