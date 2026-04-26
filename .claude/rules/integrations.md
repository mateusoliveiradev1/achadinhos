# Integration Rules

1. Each marketplace provider implements `MarketplaceProvider` interface
2. External DTOs live in `providers/{name}/dtos.ts` — never leak into domain
3. Mappers (`providers/{name}/mapper.ts`) convert external → internal types
4. HTTP clients handle retries (max 3) and rate limiting (429 + Retry-After)
5. Use `Result<T, Error>` return type — never throw from clients
6. Structured logging with `createLogger()` for all API calls
7. Sync jobs persist progress in `sync_jobs` and `sync_job_logs` tables
8. Failed items in a batch do NOT abort the entire batch
