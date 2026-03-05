# Brief (RUN_ID: 20260305_155440)

## 1) Goal
Fix publish-path persistence so `POST /product/public/:id` updates the product state in MongoDB for the authenticated shop and no longer returns success with `metadata: 0` for valid owned products.

## 2) Non-goals
- Refactor product module architecture.
- Change auth middleware contract.
- Redesign publish response payload format.

## 3) Constraints
- Minimal diff; smallest change set.
- Preserve public APIs unless explicitly allowed.
- No UI/behavior change outside scope.
- Follow repo conventions found in investigation.
- Review-loop rule: if reviewer verdict is NEEDS FIXES, executor must apply `fixlist.md` and reviewer re-reviews until PASS/PASS WITH NOTES.
- STOP rule: if requirements are unclear or missing, write `questions.md` and STOP (no guessing).

## 4) Acceptance criteria (Done when)
- For authenticated owner, publish call routes shop identity correctly and repository update matches target document.
- API response shape remains `{ message, status, metadata }` and `metadata` reflects write result for publish action.
- For the provided repro product in local dev, expected persisted outcome is:
  - `isPublished=true`
  - `isDraft=false`
  - `updatedAt` changed
- No code changes outside approved scope files.

## 5) Open questions
- None blocking code change.
- Manual runtime verification remains environment-dependent (requires running API + MongoDB).

## 6) In scope files (Must change / May change / Must NOT change)
- Must change:
  - `src/controllers/product.controller.js`
- May change:
  - `src/services/product.service.xxx.js`
  - `src/models/repositories/product.repo.js`
- Must NOT change:
  - `src/routes/product/index.js`
  - `src/auth/authUtils.js`
  - Unrelated endpoints/modules

## 7) Approach
1. Update publish controller to pass authenticated shop ID from `req.user.userId` (token payload key) instead of `req.user.id`.
2. Keep service/repository flow unchanged unless verification indicates additional correction is needed.
3. Validate diff remains scoped to publish controller.

No-touch confirmations:
- No auth middleware changes.
- No repository query shape changes unless required.

## 8) Verification
- Command: `git diff -- src/controllers/product.controller.js`
  - Expected signal: only publish payload field update from `req.user.id` to `req.user.userId`.
- Manual check (env-dependent):
  - Re-run `POST {{url_dev}}/product/public/69a93047e490a3b59641f97f` with valid auth headers.
  - Expected signal: DB document transitions to published state and timestamp updates.

## 9) Rollback plan
- Revert controller change in `src/controllers/product.controller.js` to previous field mapping.
- Re-run publish repro to confirm behavior returns to previous state (for diagnosis only).

## 10) Decision log (only if tradeoffs exist; otherwise "None")
- Chosen minimal fix at controller boundary because investigation shows identity field mismatch originates there.
