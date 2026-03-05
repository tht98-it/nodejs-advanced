# Task Board

## Run metadata
- RUN_ID: 20260305_155440
- created_at: 2026-03-05 15:54:40 (local)
- repo: nodejs-advanced
- branch: Unknown

## Epics -> Tickets

### Epic 1: Restore publish persistence correctness

#### Ticket 1.1: Reproduce and isolate write-path failure in publish flow
- Goal: Confirm where `publishProductByShop` reports success without mutating MongoDB, and capture the exact failed write signal for the provided product ID.
- Risk / Complexity: M
- Done when (acceptance criteria):
  - API call `POST {{url_dev}}/product/public/69a93047e490a3b59641f97f` reproduces issue in local dev with response containing success message and `metadata: 0`.
  - A DB check shows `_id: 69a93047e490a3b59641f97f` remains `isDraft=true`, `isPublished=false`, unchanged `updatedAt` after call.
  - Write result details are captured (matched/modified count or equivalent signal) at repository/service boundary.
- In scope / Out of scope:
  - In scope: publish endpoint path leading to `publishProductByShop` and immediate write result diagnostics.
  - Out of scope: unrelated product endpoints and broad model refactor.
- Dependencies / ordering: First ticket; blocks all implementation tickets.
- Unknowns / blockers: None blocking reproduction; exact caller chain outside repository is unknown until investigation.
- Suggested reads:
  - `src/model/repositoris/product.repo.js`
- Verification notes:
  - Manual: invoke publish endpoint once and capture response JSON + before/after DB snapshot.
  - Signal: response success + unchanged DB fields confirms repro.

#### Ticket 1.2: Fix repository publish update so DB state changes correctly
- Goal: Ensure publish action persists `isPublished=true`, `isDraft=false`, and updates `updatedAt` for the targeted product-shop pair.
- Risk / Complexity: M
- Done when (acceptance criteria):
  - Publish flow mutates target document in MongoDB for valid `product_id` + `shop_id`.
  - `metadata`/write-result semantics no longer report success when no write occurs (or behavior is explicitly aligned with existing contract).
  - No contract break in response shape for successful publish endpoint calls.
- In scope / Out of scope:
  - In scope: repository write query/filter/update logic and immediate caller handling needed for correctness.
  - Out of scope: redesign of product module architecture.
- Dependencies / ordering: Depends on Ticket 1.1 findings.
- Unknowns / blockers: Caller-side handling expectations for `metadata` if no modification occurs.
- Suggested reads:
  - `src/model/repositoris/product.repo.js`
- Verification notes:
  - Command/tests: run targeted publish-path test if present; otherwise add focused test around repository/service write result.
  - Signal: modified document and non-zero write signal on successful publish.

#### Ticket 1.3: Regression verification for publish/draft state transitions
- Goal: Verify fix does not regress related product state flows.
- Risk / Complexity: M
- Done when (acceptance criteria):
  - Publish endpoint sets expected state and timestamp change for a draft product.
  - Related draft/unpublish and product read/list behavior remain consistent after fix.
  - Evidence package includes response payload, write result signal, and DB before/after snapshots.
- In scope / Out of scope:
  - In scope: checks tied directly to state transition correctness for publish-related flows.
  - Out of scope: performance tuning or unrelated endpoint behavior.
- Dependencies / ordering: Runs after Ticket 1.2.
- Unknowns / blockers: Availability of automated tests in current repo.
- Suggested reads:
  - `src/model/repositoris/product.repo.js`
- Verification notes:
  - Manual: execute publish plus one related state-flow check and compare DB/output.
  - If automated tests unavailable, document manual verification evidence explicitly.

## Planning mode recommendation
- Full-path
- Reason: Risk is M with persistence correctness impact; requires investigate -> brief -> execute -> verify -> review -> close.
