# CLAUDE.md — apps/worker
## Purpose: Background sync jobs — product import, price refresh, availability checks, snapshots.
## Stack: Node.js + tsx, uses packages/integrations and packages/core.
## Rules: Jobs are idempotent. Creates sync_jobs records. Logs structured events. Graceful shutdown.
