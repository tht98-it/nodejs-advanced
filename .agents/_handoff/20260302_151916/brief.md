# Brief (RUN_ID: 20260302_151916)

## 1) Goal
Implement `getAllDraftsForShop` in `src/controllers/product.controller.js` so authenticated shop users can retrieve their draft products using existing response and auth conventions.

## 2) Non-goals
- Refactor unrelated auth/service/model modules.
- Redesign product response schema.
- Add new persistence behavior.

## 3) Constraints
- Minimal diff; smallest change set.
- Preserve public APIs unless explicitly allowed.
- No UI/behavior change outside scope.
- Follow repo conventions found in investigation.
- Review-loop rule: if reviewer verdict is NEEDS FIXES -> executor must apply `fixlist.md` and reviewer re-reviews until PASS/PASS WITH NOTES.
- STOP rule: if requirements are unclear or missing, write `questions.md` and STOP (no guessing).

## 4) Acceptance criteria (Done when)
- `src/controllers/product.controller.js` exports a valid controller class instance with a defined `getAllDraftsForShop` handler.
- `getAllDraftsForShop` uses authenticated shop context (`req.user.userId`) and calls product service draft-fetch method.
- Handler returns a `SuccessResponse` payload with stable envelope `{ message, status, metadata }` and no syntax/runtime parse errors.
- `node --check src/controllers/product.controller.js` passes.

## 5) Open questions
- Existing repository has unrelated dirty changes. Confirmation is required before execution stage to proceed with a focused edit in this dirty tree.

## 6) In scope files (Must change / May change / Must NOT change)
- Must change: `src/controllers/product.controller.js`
- May change: `src/routes/product/index.js` (only if route exposure is required for validation)
- Must NOT change: `src/auth/*`, `src/models/*` (except read-only inspection), unrelated controllers/services.

## 7) Approach
1. Repair controller file structure so class methods are valid and module parses.
2. Keep `createProduct` behavior aligned with current success-response pattern.
3. Implement `getAllDraftsForShop` as `asyncHandler` class field calling `ProductServiceV2.findAllDraftsForShop({ product_shop: req.user.userId })`.
4. Preserve no-touch areas and avoid service/model refactors.

No-touch confirmations:
- Do not alter authentication middleware behavior.
- Do not alter repository query logic.

## 8) Verification
- Command: `node --check src/controllers/product.controller.js`
- Expected signal: no syntax errors.
- Manual check: invoke drafts handler route (if wired) with authenticated user context.
- Expected signal: 200 response with `SuccessResponse` envelope and draft metadata array/object.

## 9) Rollback plan
- Revert only the controller file change (`src/controllers/product.controller.js`) to previous state.
- Re-run syntax check to confirm rollback integrity.

## 10) Decision log (only if tradeoffs exist; otherwise “None”)
- None
