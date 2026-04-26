# CLAUDE.md — packages/db

## Purpose
Database schema, client, migrations, and query helpers using Drizzle ORM with Neon Postgres.

## Responsibilities
- Define all database tables, indexes, and relations
- Provide `createDb()` factory for Drizzle client
- Hold Drizzle migrations
- Export typed schema for use in repositories

## Boundaries
- NO business logic here — only persistence
- NO direct imports of `packages/core` — this is a lower layer
- Schema changes require `pnpm db:generate`

## Rules
- Use `uuid` for PKs, `decimal` for money, `timestamp(withTimezone)` for dates
- Every table has `createdAt` and `updatedAt`
- Soft delete via `deletedAt` column
- Unique constraints for natural keys (source+sourceProductId, slug)
