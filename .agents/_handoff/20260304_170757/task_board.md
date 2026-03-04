# Task Board

## Run metadata
- RUN_ID: 20260304_170757
- created_at: 2026-03-04 17:08:08 +07:00
- repo: C:\Users\thai.tran\Downloads\nodejs-advanced
- branch: main
- commit: ef3ad8b

## Epics -> Tickets

### Epic 1: Build REST Client Coverage for Existing API Routes

#### Ticket 1: Inventory route modules and request patterns
- Goal: Enumerate all mounted routes from `src/routes` and define per-module `.http` file boundaries and header/template conventions to match `access.post.http` style.
- Risk / Complexity: M
- Done when (acceptance criteria):
  - `src/routes/index.js` and each module route file under `src/routes/**/index.js` are reviewed and a route inventory (method + path + module) exists.
  - The inventory maps each endpoint to one module output file under `src/postman/`.
  - Header baseline is documented from sample (`Content-Type`, `x-api-key`, and auth-related headers where required).
- In scope / Out of scope:
  - In scope: Existing mounted routes in `src/routes/access`, `src/routes/shop`, `src/routes/product`.
  - Out of scope: Adding new API behavior, changing route/controller logic.
- Dependencies / ordering: First ticket. Blocks all generation work.
- Unknowns / blockers:
  - Whether every protected endpoint must include placeholder auth headers or only known protected ones.
- Suggested reads:
  - `src/routes/index.js`
  - `src/routes/access/index.js`
  - `src/routes/shop/index.js`
  - `src/routes/product/index.js`
  - `src/postman/access.post.http`
- Verification notes:
  - Command: `Get-ChildItem src/routes -Recurse -File` and confirm expected route files are covered.
  - Expected signal: All discovered route files are represented in the inventory.

#### Ticket 2: Generate per-module REST client files in `src/postman`
- Goal: Create/update `.http` files grouped by module so every route from Ticket 1 has a runnable request definition using `@url_dev=http://localhost:3056/v1/api` and sample-compatible structure.
- Risk / Complexity: M
- Done when (acceptance criteria):
  - `.http` files exist per module grouping in `src/postman/` (naming aligned to module/route names).
  - Every in-scope route has at least one request block with correct method and path.
  - Request sections follow sample style: section headers (`###`), URL template (`{{url_dev}}/...`), and relevant headers.
- In scope / Out of scope:
  - In scope: Access, shop, and product route modules and all methods declared there.
  - Out of scope: Refactoring existing postman files beyond needed consistency updates.
- Dependencies / ordering: Depends on Ticket 1 route inventory.
- Unknowns / blockers:
  - Example payloads for some endpoints may be unknown from route declarations alone.
- Suggested reads:
  - `src/postman/access.post.http`
  - Route files identified in Ticket 1
- Verification notes:
  - Command: `Get-ChildItem src/postman -File`.
  - Expected signal: Output contains one file per chosen module grouping.

#### Ticket 3: Validate route-to-request coverage and runnable baseline
- Goal: Verify no route is missed and resulting `.http` files can be executed without manual structural fixes.
- Risk / Complexity: M
- Done when (acceptance criteria):
  - Coverage checklist shows each route mapped to exactly one request block.
  - Spot-check execution of representative endpoints from each module succeeds or returns expected auth/business errors (not malformed request errors).
  - No regression: existing `src/postman/access.post.http` remains valid in structure.
- In scope / Out of scope:
  - In scope: Structural validity and route coverage verification.
  - Out of scope: Deep end-to-end business validation of all payload permutations.
- Dependencies / ordering: Depends on Ticket 2 generation completion.
- Unknowns / blockers:
  - Runtime environment data (IDs/tokens) may be needed for authenticated endpoint execution.
- Suggested reads:
  - Generated files in `src/postman/`
  - `src/postman/access.post.http`
- Verification notes:
  - Manual check: Compare route inventory from Ticket 1 vs generated request sections.
  - Manual/API check: Run representative requests via REST Client and confirm request syntax is accepted.
