# Spec: Ingestion Engine

## Context
Vitrio imports products from external marketplace APIs. The ingestion engine handles fetching, transforming, and persisting product data.

## Problem
Each marketplace has different APIs, rate limits, data formats, and authentication methods. We need a uniform abstraction that handles all of this.

## Objective
Build a provider-based ingestion system that supports multiple marketplaces, handles retries and rate limits, and produces idempotent imports.

## Scope
- Provider contract (interface all integrations implement)
- Mercado Livre provider (first implementation)
- HTTP client with retries and rate limit handling
- External DTOs → Internal DTO mapping
- Sync job tracking (status, progress, errors)
- Batch and single-item import
- Price and availability refresh

## Not in Scope
- Crawling/scraping (API-first approach)
- Real-time webhook listeners (future)
- User-initiated imports from frontend (admin-only)

## Contracts
- `MarketplaceProvider` interface (packages/integrations)
- `ProductImportInput` (packages/validation)
- `MLItemResponse`, `MLSearchResponse` (ML-specific DTOs)

## Business Rules
1. Each provider implements `MarketplaceProvider` interface
2. All external data passes through a mapper before hitting domain
3. Retries: max 3 attempts with exponential backoff
4. Rate limits: respect 429 + Retry-After header
5. Sync jobs track total/processed/failed counts
6. Failed items don't abort the entire batch

## Edge Cases
- ML API returns 429 → wait and retry
- ML API returns 404 for item → mark as unavailable
- Network timeout → retry with backoff
- Duplicate in batch → skip silently (idempotent)

## Acceptance Criteria
- [ ] ML client can fetch a single item by ID
- [ ] ML client can search and return paginated results
- [ ] Mapper correctly transforms ML response to internal format
- [ ] Retry logic handles 429 and server errors
- [ ] Sync job records progress and errors

## Test Plan
- Unit: ML mapper (MLItemResponse → ProductImportInput)
- Unit: ML mapper edge cases (missing fields, null values)
- Integration: ML client with mocked HTTP responses
- Integration: Full sync flow (fetch → map → import → snapshot)
