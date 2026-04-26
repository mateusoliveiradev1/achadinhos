# CLAUDE.md — packages/core

## Purpose
Domain logic — entities, use cases, services. Framework-agnostic.

## Responsibilities
- Product entity with business rules (activation, pricing, scoring)
- Use cases (importProduct, updatePrice, trackClick)
- Domain services as needed
- Zero framework imports — pure TypeScript

## Boundaries
- NO Drizzle, Next.js, tRPC, or React imports
- Dependencies injected via interfaces
- Uses only `packages/shared`, `packages/contracts`, `packages/validation`

## Rules
- Entities are immutable value objects (return new instances on mutation)
- Use cases accept dependency interfaces, return Result<T, E>
- ALL domain logic must have unit tests
- Test before or alongside implementation (TDD)
