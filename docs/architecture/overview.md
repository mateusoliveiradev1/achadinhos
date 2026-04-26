# Vitrio — Architecture Overview

## System Architecture

Vitrio is built around 4 engines:

### 1. Catalog Engine
- Internal product catalog persisted in Neon Postgres
- Normalized model decoupled from marketplace providers
- Products, categories, brands, sellers, images, variants, attributes
- Internal scoring and curation status

### 2. Ingestion Engine
- Provider-based integration architecture
- Each marketplace has: client → DTOs → mapper → sync service
- Supports: single import, batch import, incremental sync
- Retry logic, rate limiting, structured logging
- Idempotent upserts via source + sourceProductId

### 3. Curation Engine
- Admin dashboard for product review and management
- Featured slots, collections, status management
- Automatic and manual curation rules
- Sync job monitoring and error visibility

### 4. Monetization + SEO Engine
- Affiliate links decoupled from catalog
- Click tracking via /go/[slug] redirect
- Analytics events for product views, clicks, searches
- Programmatic SEO pages (price ranges, rankings, editorial)
- Dynamic metadata, Schema.org, breadcrumbs, sitemaps

## Data Flow

```
Marketplace API → Provider Client → Mapper → Import Use Case → DB
                                                                 ↓
                                                          Public Site ← tRPC ← DB
                                                          Admin Panel ← tRPC ← DB
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Monorepo | Turborepo + pnpm |
| Frontend | Next.js 15, React 19, Tailwind CSS |
| API | tRPC v11, Zod |
| Database | Drizzle ORM, Neon Postgres |
| Cache | Upstash Redis |
| Auth | Auth.js / Better Auth |
| Testing | Vitest, Playwright |
| Deploy | Vercel |
