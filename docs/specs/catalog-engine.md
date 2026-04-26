# Spec: Catalog Engine

## Context
Vitrio needs a persistent internal catalog of products imported from external marketplaces. The catalog is the single source of truth for all product data rendered on the public site.

## Problem
External marketplace APIs are rate-limited, unreliable, and return denormalized data. We cannot depend on them at render time.

## Objective
Build an internal catalog engine that stores normalized product data, supports multiple providers, and serves all public pages from persisted data.

## Scope
- Product CRUD with all fields (title, description, price, images, variants, attributes)
- Category, brand, seller, and marketplace entities
- Price and availability snapshots
- Internal scoring and curation status
- Slug-based routing
- Deduplication by source + sourceProductId

## Not in Scope
- Real-time API calls to marketplaces during page render
- User-generated content (reviews, comments)
- Shopping cart or checkout

## Contracts
- `ProductImportInput` (Zod schema in packages/validation)
- `ProductOutput` / `ProductDetailOutput` (types in packages/contracts)

## Business Rules
1. Products are uniquely identified by `(source, sourceProductId)`
2. Slug is auto-generated from title, must be unique
3. Price snapshots are taken on every sync
4. Products start as `draft`, must be activated explicitly or via auto-rules
5. Discount is calculated as `((original - current) / original) * 100`
6. Soft-deleted products retain data but are excluded from public queries

## Edge Cases
- Duplicate slugs → append sourceProductId suffix
- Missing original price → discount = 0
- Provider returns 0 price → mark product as unavailable
- Image URLs use http → rewrite to https

## Acceptance Criteria
- [ ] Import a new product and verify it persists correctly
- [ ] Re-import same product and verify upsert (no duplicates)
- [ ] Price snapshot created on every import
- [ ] Slug generation works with accented characters
- [ ] Inactive products excluded from public queries

## Test Plan
- Unit: Product entity (discount calc, canActivate, state transitions)
- Unit: slugify with edge cases (accents, special chars)
- Integration: importProduct use case with mock dependencies
- Integration: DB queries for product listing with filters
