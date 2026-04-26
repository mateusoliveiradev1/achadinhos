# TDD Rules

1. Write tests before or alongside implementation, never after
2. Domain logic (entities, use cases) MUST have unit tests
3. Mappers and transformers MUST have unit tests
4. Use test factories from `packages/testing` — never hard-code test data
5. Integration tests use real DB where possible, mock external APIs
6. Test file naming: `*.test.ts` next to the source file
7. Use `describe/it/expect` style from Vitest
8. Minimum coverage targets: domain 90%, services 80%, utils 90%
9. E2E tests for critical user flows only (import, redirect, admin CRUD)
