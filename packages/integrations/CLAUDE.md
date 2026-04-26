# CLAUDE.md — packages/integrations

## Purpose
Marketplace provider integrations. Currently: Mercado Livre. Architected for expansion.

## Responsibilities
- MarketplaceProvider interface contract
- Per-provider: HTTP client, external DTOs, mapper, sync service
- Retry logic, rate limiting, structured logging

## Boundaries
- External DTOs NEVER leak into domain — always map to internal types
- NO database access — providers return `ProductImportInput`
- NO React or UI code

## Rules
- Each provider in `src/providers/{name}/`
- HTTP clients return `Result<T, Error>`, never throw
- Max 3 retries with exponential backoff
- Respect 429 + Retry-After
- All API calls logged with `createLogger()`
- Mappers have unit tests covering edge cases
