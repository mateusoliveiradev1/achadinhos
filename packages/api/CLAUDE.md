# CLAUDE.md — packages/api

## Purpose
tRPC root router and sub-routers. This is the typed API layer connecting frontend to backend.

## Responsibilities
- Define tRPC context (db + session)
- Define public, protected, and admin procedures
- Route requests to domain use cases in `packages/core`
- Validate all inputs with Zod (from `packages/validation`)

## Boundaries
- NEVER put business logic in routers — delegate to `packages/core`
- NEVER import React or frontend code
- Routers are thin orchestration layers

## Rules
- Each domain gets its own router file in `src/routers/`
- All inputs validated with Zod schemas
- Use `superjson` transformer
- Export `AppRouter` type for client inference
