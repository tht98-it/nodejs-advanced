# Problem Clarifier (RUN_ID: 20260302_151232)

## Intake summary (what you told me)
- Context: Need new Product Service API operations based on existing service/controller/model/route structure in this project.
- Symptom: Missing endpoints/methods for `findAll`, `findOne`, `SelectData`, and `unSelectData`.
- Environment: UNKNOWN (likely local development project).
- Evidence provided:
  - Text/logs: User request text only.
  - Screenshots: None provided.
- Unknowns: Exact endpoint paths, HTTP methods, request/response schema, filter/pagination behavior, error handling rules, auth requirements, and verification method.

## Clarifying questions (max 8)
1) For `findAll` and `findOne`, what exact response shape should be returned (fields + envelope format)?
2) What identifiers should `findOne`, `SelectData`, and `unSelectData` use (e.g., product `id`, `sku`, or something else)?
3) Should `SelectData` / `unSelectData` update a specific field (for example `isSelected`), and if so what field name/type exists in the current Product model?
4) Which HTTP methods and route paths do you want for each API (or should we follow the project�s existing Product route convention)?
5) Does `findAll` require pagination, sorting, searching, or filtering? If yes, what query params are required?
6) Are there authorization/role constraints for these APIs, or should they match existing Product endpoints exactly?
7) What should happen when product is not found or input is invalid (status codes + error format)?
8) How do you want verification done: unit/integration test updates, or manual API test steps only?

## Assumptions (only if needed)
- (ASSUMPTION) This is a feature request (not a bug) to add missing Product APIs in an existing Node.js codebase.
- (ASSUMPTION) Implementation must follow existing architecture and conventions in current `service`, `controller`, `models`, and `route` layers.
- (ASSUMPTION) Risk is at least medium until API contract details are confirmed.

## Paste into $task-breaker
```txt
Title: Add Product APIs findAll, findOne, SelectData, and unSelectData following existing architecture

Context
- App/module: Product Service API (service/controller/models/route layers)
- Environment (dev/prod/staging): UNKNOWN
- Started (YYYY-MM-DD or UNKNOWN): UNKNOWN
- Recent changes: UNKNOWN

Expected vs Actual
- Expected: Product module exposes `findAll`, `findOne`, `SelectData`, and `unSelectData` APIs consistent with existing code patterns and API conventions.
- Actual: These APIs are requested but currently not available/complete in the Product module.
- Error evidence (logs/status codes/screenshot notes): No logs/screenshots provided; request came as feature requirement.

Repro steps
1) Open current Product routes/controllers/services and check available handlers.
2) Confirm missing handlers/endpoints for `findAll`, `findOne`, `SelectData`, `unSelectData`.
- Frequency (always/sometimes): Always (feature gap)
- Preconditions (role/data/env vars): Existing Product model and API scaffold present.

Scope
- In-scope: Add/complete Product API methods and routing for `findAll`, `findOne`, `SelectData`, `unSelectData` based on existing project structure.
- Out-of-scope: Refactoring unrelated modules; changing global API format without explicit requirement.
- Constraints: Preserve existing architecture and coding conventions in service/controller/model/route.

Risk
- Proposed: M
- Rationale: API-contract and data-model decisions can affect existing clients and behavior.

Done when
- [ ] Product endpoints/methods for `findAll`, `findOne`, `SelectData`, `unSelectData` exist and are wired through route -> controller -> service.
- [ ] Behavior and responses match the project�s existing Product/API conventions (including error handling).
- [ ] No regression: Existing Product APIs continue to function with unchanged contracts unless explicitly approved.

Suggested Reads (for investigator)
- UNKNOWN unless user provides paths; otherwise list exact paths given by user/artifacts.

Verification notes
- Commands/tests: Run project test/lint commands relevant to Product module (UNKNOWN exact command).
- Manual checks: Call each endpoint with valid/invalid input and verify success/error responses.
- Evidence to capture: Endpoint list, request/response samples, and regression test output.
```
