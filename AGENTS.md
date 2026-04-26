# AGENTS.md — Vitrio Monorepo

## Project Overview

**Vitrio** is a curated products marketplace with affiliate monetization. This is a production-grade monorepo built with Turborepo, pnpm, Next.js, tRPC, Drizzle ORM, and Neon Postgres.

## Architecture

```
apps/web     → public storefront (Next.js 15)
apps/admin   → admin dashboard (Next.js 15)
apps/worker  → background sync jobs

packages/api          → tRPC root + sub-routers
packages/db           → Drizzle schema, client, migrations
packages/core         → domain entities, use cases, services
packages/integrations → ML + future provider clients/mappers
packages/contracts    → shared input/output types
packages/validation   → Zod schemas
packages/analytics    → event tracking
packages/seo          → metadata, JSON-LD, breadcrumbs
packages/ui           → design tokens, shared components
packages/shared       → Result type, errors, logger, utils
packages/config       → env validation, constants
packages/testing      → test factories, helpers
```

## Mandatory Rules

1. **TypeScript strict** — no `any`, no `@ts-ignore`
2. **Zod for all validation** — forms, API inputs, env vars
3. **tRPC routers do NOT contain business logic** — they orchestrate use cases from `packages/core`
4. **Domain is framework-agnostic** — `packages/core` has zero framework imports
5. **Provider data never renders directly** — always map to internal models first
6. **Result type for operations that can fail** — use `Ok()/Err()`, not thrown exceptions
7. **Imports follow dependency direction** — apps → packages, never packages → apps

## Dependency Rules

- `packages/core` depends only on `shared`, `contracts`, `validation`
- `packages/api` depends on `core`, `db`, `validation`, `contracts`, `shared`
- `packages/integrations` depends on `shared`, `contracts`, `validation`
- `packages/ui` has NO domain imports
- `packages/seo` depends only on `config`
- Apps depend on any package

## Commands

```bash
pnpm dev          # start all dev servers
pnpm build        # build all
pnpm test         # run all tests
pnpm lint         # lint all
pnpm typecheck    # type-check all
pnpm db:generate  # generate Drizzle migrations
pnpm db:push      # push schema to Neon
```

## Checklist Before Committing

- [ ] `pnpm typecheck` passes
- [ ] `pnpm lint` passes
- [ ] `pnpm test` passes
- [ ] No `any` types introduced
- [ ] New features have specs in `docs/specs/`
- [ ] AGENTS.md updated if architecture changed
