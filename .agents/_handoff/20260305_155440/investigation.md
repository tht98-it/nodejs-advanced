# Investigation (RUN_ID: 20260305_155440)

## Conventions, entry points, read plan
- Runtime: Express + Mongoose (CommonJS).
- Product publish route: `POST /product/public/:id`.
- Entry chain reviewed:
  - `src/routes/product/index.js`
  - `src/controllers/product.controller.js`
  - `src/services/product.service.xxx.js`
  - `src/models/repositories/product.repo.js`
  - Auth context source: `src/auth/authUtils.js`
- Read objective: confirm why publish returns success with `metadata: 0` and no DB mutation.

## Contract notes (APIs/DTOs/config/env/side effects)
- Controller response contract for publish currently:
  - message: `"Publish Product success!"`
  - metadata: numeric result from repository write (`modifiedCount`)
- Auth middleware (`authenticationV2`) places decoded token at `req.user` with key `userId` (not `id`).
- Repository publish filter requires both:
  - `_id = product_id`
  - `product_shop = shop_id`
- Side effect expectation: update `isDraft`, `isPublished`, and timestamp for matched product.

## Invariants (must not change)
- Endpoint and route signature remain `POST /product/public/:id`.
- Success response shape should remain compatible (`message`, `status`, `metadata`).
- Scope limited to publish-path persistence correctness.

## Risks and risk->test mapping
- Risk R1: wrong shop ID field in controller causes unmatched update filter.
  - Test T1: ensure publish call passes `req.user.userId` to service; expected write match for owned product.
- Risk R2: fix introduces API contract drift.
  - Test T2: response shape unchanged for successful publish.
- Risk R3: nearby product flows regress.
  - Test T3: verify no code changes outside publish path and no change to draft/list/unpublish logic.

## Proposed in-scope file list
- Must change:
  - `src/controllers/product.controller.js`
- May change (only if required by verification findings):
  - `src/services/product.service.xxx.js`
  - `src/models/repositories/product.repo.js`
- Must not change:
  - Routes, auth middleware logic, unrelated product endpoints.

## Open questions (blockers only)
- None blocking implementation. Manual API/DB verification requires local environment credentials and running DB.
