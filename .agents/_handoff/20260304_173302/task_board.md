# Task Board

## Run metadata
- RUN_ID: 20260304_173302
- created_at: 2026-03-04 17:33:02 (local)
- repo: nodejs-advanced
- branch: main

## Epic 1: Define and expose PDF generation API

### Ticket 1.1: Add `/scan/pdf` endpoint contract and response behavior
- Goal: Expose an API endpoint that returns a generated PDF directly in the HTTP response for dev usage.
- Risk / Complexity: M
- Done when (acceptance criteria)
  - API call: `POST /scan/pdf` returns `200` with `Content-Type: application/pdf` and binary PDF body.
  - API call: invalid or missing required payload returns a client error status with a machine-readable error body.
  - API call: server-side generation failure returns a server error status without crashing the process.
- In scope / Out of scope
  - In scope: endpoint route, request validation, PDF response headers/body.
  - Out of scope: authentication/authorization, persistent file storage, non-PDF export types.
- Dependencies / ordering
  - Depends on Ticket 1.2 for payload schema decisions.
  - Should land before Ticket 2.1 verification automation.
- Unknowns / blockers
  - Exact payload fields for "basic information user and table (random column)" are still loosely defined.
- Suggested reads
  - Unknown (investigator should locate current API route registration and controller/service layout).
- Verification notes
  - Prefer integration test calling `/scan/pdf` and asserting status code + response headers + non-empty PDF bytes.

### Ticket 1.2: Define minimal payload schema and default PDF formatting
- Goal: Lock down a minimal, deterministic input schema and baseline PDF layout so implementation is testable.
- Risk / Complexity: M
- Done when (acceptance criteria)
  - API contract includes required user basic fields and table row structure with sample payload.
  - Missing/invalid required fields map to documented client error responses.
  - Generated PDF includes user basic section and one table with dynamic columns/rows from input data.
- In scope / Out of scope
  - In scope: schema definition, validation rules, default layout choices (page size/orientation/margins/font).
  - Out of scope: advanced styling/theming, localization variants, template editor.
- Dependencies / ordering
  - Blocks Ticket 1.1 implementation details and Ticket 2.1 test fixtures.
- Unknowns / blockers
  - Whether random columns means fully dynamic keys per request or a bounded set of optional columns.
- Suggested reads
  - Unknown (investigator should find existing validation patterns and shared DTO/schema conventions).
- Verification notes
  - Verify with one valid payload and at least two invalid payload cases.

## Epic 2: Verify behavior and regressions in dev

### Ticket 2.1: Add verification coverage for success and failure flows
- Goal: Ensure `/scan/pdf` behavior is reproducible and safe to change with clear pass/fail signals in dev.
- Risk / Complexity: M
- Done when (acceptance criteria)
  - Command: project test command including API tests passes with added `/scan/pdf` coverage.
  - Manual/API check: valid payload returns downloadable/openable PDF.
  - Manual/API check: invalid payload returns expected client error format/status.
  - No regression: existing API tests (or smoke checks if tests are unavailable) still pass.
- In scope / Out of scope
  - In scope: tests/checklist for endpoint behavior and error handling.
  - Out of scope: performance benchmarking, production monitoring, infra rollout.
- Dependencies / ordering
  - Depends on Epic 1 completion.
- Unknowns / blockers
  - Repository test command and test framework path are unknown.
- Suggested reads
  - Unknown (investigator should identify test harness and API test location).
- Verification notes
  - If automated tests are unavailable, capture manual evidence: request payload, status, headers, and output file open result.
