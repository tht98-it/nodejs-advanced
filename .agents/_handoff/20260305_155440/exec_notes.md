Dispatch: handoff-pipeline (Risk not all L)

# Execution Notes (RUN_ID: 20260305_155440)

## Preflight
- Brief resolved: `.agents/_handoff/20260305_155440/brief.md` (present, matching RUN_ID).
- Repo state at start: dirty (pre-existing changes present before this execution).
- Initial `git status --porcelain` included:
  - `.agents/_handoff/ACTIVE_RUN.txt`
  - `.agents/_handoff/problem-clarifier/20260302_151232/clarifier.md`
  - `src/models/repositories/product.repo.js`
  - `src/postman/access.post.http`
  - `src/postman/product.post.http`
  - `src/services/product.service.xxx.js`
- Initial `git diff --name-only` also reflected the same pre-existing paths.

## 1) Change summary
- Fixed publish controller shop identity mapping from `req.user.id` to `req.user.userId`.
- This aligns publish request payload with auth token decode shape set by `authenticationV2`.
- Preserved response shape (`message`, `status`, `metadata`) and service/repository contract.

## 2) Paths touched
- `src/controllers/product.controller.js`

## 3) No-touch confirmations
- Did not modify auth middleware (`src/auth/authUtils.js`).
- Did not modify product repository query/update logic in this execution.
- Did not modify product routes.

## 4) `git diff --name-only` (after)
- `.agents/_handoff/ACTIVE_RUN.txt`
- `.agents/_handoff/problem-clarifier/20260302_151232/clarifier.md`
- `src/controllers/product.controller.js`
- `src/models/repositories/product.repo.js`
- `src/postman/access.post.http`
- `src/postman/product.post.http`
- `src/services/product.service.xxx.js`

## 5) `git diff --stat`
- `.agents/_handoff/ACTIVE_RUN.txt                    |  2 + -`
- `.agents/_handoff/problem-clarifier/.../clarifier.md | 96 ++++++++++------------`
- `src/controllers/product.controller.js               |  4 + -`
- `src/models/repositories/product.repo.js             | 27 +++---`
- `src/postman/access.post.http                        |  4 + -`
- `src/postman/product.post.http                       | 11 +--`
- `src/services/product.service.xxx.js                 |  3 + -`

## 6) Verification evidence
- Command: `git diff -- src/controllers/product.controller.js`
- Result: only functional change is `product_shop : req.user.id` -> `product_shop : req.user.userId` in publish handler.
- Manual runtime/API verification: not run in this environment (requires running app + MongoDB + credentials).

## 7) Deviations
- None.

## 8) Known limitations / follow-ups
- Existing unrelated/pre-existing modified files remain in working tree.
- End-to-end DB mutation verification must be executed in local runtime using provided endpoint and product ID.
