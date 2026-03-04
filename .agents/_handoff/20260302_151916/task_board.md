# Task Board

## Run metadata
- RUN_ID: 20260302_151916
- created_at: 2026-03-02 15:19:16
- repo: NodeJS-Advanced
- branch: main
- commit: 2bb8bdf

## Epics -> Tickets

### Epic 1: Implement draft-products retrieval endpoint behavior

#### Ticket 1.1: Baseline existing product-controller patterns
- Goal: Identify and document the existing response contract, error handling, and service-calling conventions used by nearby product controller handlers so getAllDraftsForShop can be implemented consistently.
- Risk / Complexity: M
- Done when (acceptance criteria)
- src/controllers/product.controller.js is reviewed and at least one comparable list/retrieval handler pattern is identified for response shape and status handling.
- Required collaborators/functions for draft listing are identified from existing imports/usages in the same controller or linked services.
- In scope / Out of scope
- In scope: Reading existing controller/service files to establish implementation contract.
- Out of scope: Functional code changes beyond what is necessary for getAllDraftsForShop.
- Dependencies / ordering: Must complete before Ticket 1.2.
- Unknowns / blockers
- Current expected API response schema for draft listing is unknown from user input.
- Source of shop identity (auth context vs params/query) is unknown from user input.
- Suggested reads
- src/controllers/product.controller.js
- src/services/product.service.js (if present)
- Verification notes
- Command: g "getAllDraftsForShop|publish|draft|findAll" src/controllers src/services
- Expected signal: Existing conventions and related service entry points are discoverable.

#### Ticket 1.2: Implement getAllDraftsForShop in product controller
- Goal: Implement getAllDraftsForShop in src/controllers/product.controller.js using established local conventions and best-practice defaults for success, empty-state, and error handling.
- Risk / Complexity: M
- Done when (acceptance criteria)
- API call to handler path backed by getAllDraftsForShop returns draft products for the current shop context with consistent status/response shape used by the module.
- Empty result returns a valid non-crashing response consistent with local patterns.
- Invalid/unauthorized access path returns module-consistent error handling behavior.
- No syntax/runtime errors introduced in touched files.
- In scope / Out of scope
- In scope: Changes required in src/controllers/product.controller.js and directly required service wiring only if needed for this handler.
- Out of scope: Broad refactors, schema redesign, or changes to unrelated product endpoints.
- Dependencies / ordering: Depends on Ticket 1.1; verification depends on executable test/manual route availability.
- Unknowns / blockers
- Exact endpoint route and auth middleware behavior are unknown until code inspection.
- Test command availability is unknown until package scripts are inspected.
- Suggested reads
- src/controllers/product.controller.js
- src/routes (relevant product route file, exact path Unknown)
- src/services/product.service.js (if present)
- Verification notes
- Command: project test/lint command for touched module (Unknown until scripts inspected).
- Manual check: invoke the draft-list endpoint/handler with valid and invalid shop context and confirm status + response contract.

## Planning mode recommendation
- Full-path: Yes
- Reason: Unknowns around API contract and shop identity directly affect correctness, so investigation and briefing are required before execution.
