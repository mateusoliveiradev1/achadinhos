# tRPC Rules

1. Routers ONLY orchestrate — never contain business logic
2. Use `publicProcedure` for read operations, `adminProcedure` for mutations
3. ALL inputs validated with Zod via packages/validation schemas
4. Use `superjson` transformer for dates and other complex types
5. Router files live in `packages/api/src/routers/`
6. Each domain gets its own router file
7. Context provides `db` and `session` — no other deps in context
8. Errors use TRPCError with proper codes (NOT_FOUND, UNAUTHORIZED, etc.)
