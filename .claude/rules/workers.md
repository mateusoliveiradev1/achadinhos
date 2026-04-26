# Worker & Jobs Rules

1. Jobs are idempotent — safe to re-run without side effects
2. Each job type has its own file in `apps/worker/src/jobs/`
3. Jobs log structured events via `createLogger()`
4. All sync jobs create a `sync_jobs` record before starting
5. Progress updates written to `sync_jobs` table (processed/failed counts)
6. Use Upstash Redis for queue management and rate limiting
7. Jobs handle errors gracefully — log and continue, don't crash
8. Default batch size: 50 items (from config constants)
