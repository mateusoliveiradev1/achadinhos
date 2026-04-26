# CLAUDE.md — apps/web
## Purpose: Public storefront — product catalog, SEO pages, search, redirect tracking.
## Stack: Next.js 15 App Router, tRPC client, Tailwind CSS.
## Rules: Consumes internal DB via tRPC, never calls external APIs directly. Uses Vitrio design tokens. No domain logic in components.
---
# CLAUDE.md — apps/admin
## Purpose: Admin dashboard — curadoria, products, collections, sync jobs, analytics.
## Stack: Next.js 15 App Router on port 3001, tRPC client, Tailwind CSS.
## Rules: All mutations via admin tRPC procedures. Same design tokens as public site. No index/follow.
---
# CLAUDE.md — apps/worker
## Purpose: Background sync jobs — product import, price refresh, availability checks, snapshots.
## Stack: Node.js + tsx, uses packages/integrations and packages/core.
## Rules: Jobs are idempotent. Creates sync_jobs records. Logs structured events.
