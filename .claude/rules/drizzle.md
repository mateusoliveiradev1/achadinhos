# Drizzle Rules

1. Schema lives in `packages/db/src/schema/`
2. All tables have `createdAt` and `updatedAt` timestamps
3. Use `uuid` for primary keys, never auto-increment
4. Relations defined using Drizzle's `relations()` helper
5. Indexes on frequently queried columns
6. Unique constraints with `uniqueIndex()`
7. Soft delete via `deletedAt` column (not hard delete)
8. Use decimal for money, never float
9. Run `pnpm db:generate` after schema changes
10. Never write raw SQL in application code — use Drizzle query builders
