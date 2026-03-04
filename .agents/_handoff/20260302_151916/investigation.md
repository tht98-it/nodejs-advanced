# Investigation (RUN_ID: 20260302_151916)

## Repo conventions (relevant)
- Controllers use class fields with `asyncHandler(...)` wrappers and return via `SuccessResponse`/`CREATED` from `src/core/success.response.js`.
- Authenticated product routes are wired in `src/routes/product/index.js` under `authenticationV2` middleware, with shop identity exposed as `req.user.userId`.
- Product draft/publish retrieval logic exists in `ProductFactory` (`src/services/product.service.xxx.js`) and repository helpers (`src/models/repositories/product.repo.js`).

## Likely entry points
- `src/controllers/product.controller.js`
- `src/routes/product/index.js`
- `src/services/product.service.xxx.js`
- `src/models/repositories/product.repo.js`

## Read plan
1. Normalize and inspect `src/controllers/product.controller.js` structure and existing handler style.
2. Reuse existing service method for drafts (`findAllDraftsForShop`) from product factory service.
3. Confirm route exposure pattern in `src/routes/product/index.js` (only if needed for verification).

## Contract notes
- Public API/endpoint: product module currently has authenticated POST create endpoint; drafts endpoint route presence is not confirmed in the current file.
- DTO/response envelope: `SuccessResponse` emits JSON with `{ message, status, metadata }` and HTTP 200 by default.
- Config/env: none specific to this handler.
- Side effects: read-only query for drafts via repository; no DB writes expected.

## Invariants (must NOT change)
- Keep controller response envelope consistent with `SuccessResponse`.
- Keep shop context source aligned with auth middleware (`req.user.userId`).
- Avoid broad refactor outside implementing `getAllDraftsForShop` and fixing syntax/runtime correctness of `product.controller.js`.

## Risks / edge cases
- R1: Controller file currently malformed; small syntax mistakes can break module load.
- R2: Incorrect service import path/name can cause runtime `MODULE_NOT_FOUND`.
- R3: Missing/invalid user context (`req.user`) can throw in handler execution.
- R4: Empty draft set should still return successful response with empty metadata list.

## Risk -> Test mapping
- R1 -> `node --check src/controllers/product.controller.js` must pass.
- R2 -> Validate import path exists and function `findAllDraftsForShop` is callable from controller.
- R3 -> Manual/API check with auth middleware-provided user context returns 200 instead of unhandled error.
- R4 -> Manual/API check for shop with no drafts returns 200 and empty metadata structure.

## Proposed in-scope file list
- `src/controllers/product.controller.js` (must change)
- `src/routes/product/index.js` (may change only if drafts route wiring is missing and required for exposure)

## Open questions (blockers only)
- None for investigation stage.
