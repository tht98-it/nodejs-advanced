# Code Explanation

## Scope
- What this explains: Backend project architecture and runtime flow, including API endpoint behavior and current WIP/legacy signals.
- Targets (files/modules): Express bootstrap, auth middleware, route/controller/service/model layers, MongoDB config/init, and environment/runtime files listed in Sources.
- Basis (choose one):
  - Code-read explanation (files read listed below).

## Sources read
- Code:
  - `package.json`
  - `server.js`
  - `src/app.js`
  - `src/routes/index.js`
  - `src/routes/access/index.js`
  - `src/routes/product/index.js`
  - `src/routes/shop/index.js`
  - `src/controllers/access.controller.js`
  - `src/controllers/product.controller.js`
  - `src/services/access.service.js`
  - `src/services/product.service.js`
  - `src/services/shop.service.js`
  - `src/models/shop.model.js`
  - `src/models/product.model.js`
  - `src/models/keytoken.model.js`
  - `src/models/apikey.model.js`
  - `src/models/repositories/product.repo.js`
  - `src/dbs/init.mongodb.js`
  - `src/configs/config.mongodb.js`
  - `src/auth/checkAuth.js`
  - `src/auth/authUtils.js`
  - `src/core/error.response.js`
  - `src/core/success.response.js`
  - `src/helpers/asyncHandler.js`
  - `.env`
  - `docker-compose.yml`
- Artifacts:
  - `.agents/_handoff/20260302_151916/brief.md`
  - `.agents/_handoff/20260302_151916/investigation.md`
  - `.agents/_handoff/20260302_151916/task_board.md`

## High-level overview
- Node.js + Express REST backend for shop authentication and product management.
- Solves baseline e-commerce backend concerns: account access, token lifecycle, API key gating, and product catalog persistence.
- Uses layered architecture: routes -> controllers -> services -> repositories/models.
- Uses MongoDB via Mongoose for persistence.
- Uses JWT for access and refresh tokens; token keys are persisted per user.
- Applies global API key + permission middleware before versioned APIs.
- Uses standardized success/error response wrappers for API envelope consistency.
- Product domain is polymorphic (base product + type-specific collections).
- Draft product retrieval exists and is wired via authenticated product routes.
- WIP/legacy signal: controller uses `product.service.xxx` while `product.service.js` exists; this suggests ongoing migration or split implementation.

## Entry points & control flow
- Primary entry points and call chain:
  - `server.js` starts HTTP server from `src/app.js`.
  - `src/app.js` loads middleware, initializes MongoDB, mounts root router, then fallback/error handlers.
  - `src/routes/index.js` enforces API key + permission, then mounts `/v1/api` and `/v1/api/product`.
  - Route handlers invoke controllers; controllers call services; services call models/repositories.

```text
server.js
  -> app.js
    -> middleware (morgan/helmet/compression/body parsers)
    -> DB init (mongoose connect)
    -> routes/index.js
      -> apiKey + permission
      -> /v1/api/* (access routes)
      -> /v1/api/product/* (product routes)
    -> 404 handler
    -> global error handler
```

## Responsibilities by layer
- Types/interfaces:
  - No TypeScript interfaces; schemas in Mongoose models define data shape.
- HTTP clients:
  - UNKNOWN (no outbound HTTP client usage evidenced in read files).
- Business logic:
  - `access.service.js`: signup/login/logout/refresh-token rotation.
  - `product.service.js`: factory-based product creation by type.
  - `shop.service.js`: shop lookup helpers.
- UI components:
  - NONE (backend-only codebase in provided scope).

## File-by-file walkthrough
### `package.json`
- Purpose: Project metadata, runtime scripts, dependencies.
- Main exports: N/A.
- Key responsibilities: Defines `start` script and server entry (`server.js`), includes Express/Mongoose/JWT/security dependencies.
- Error/edge handling: `test` script is placeholder and exits with error.

### `server.js`
- Purpose: Process entrypoint.
- Main exports: N/A.
- Key responsibilities: Starts Express app on `PORT` (fallback `3056`).
- Error/edge handling: Graceful shutdown handler exists but commented out.

### `src/app.js`
- Purpose: App composition.
- Main exports: `app` instance.
- Key responsibilities: Middleware stack, DB init import, route mounting, 404 and global error handling.
- Error/edge handling: Standardized JSON error response with optional stack in development.

### `src/routes/index.js`
- Purpose: Root API router.
- Main exports: Express router.
- Key responsibilities: Global API key and permission checks; mounts access and product routers.
- Error/edge handling: Delegates middleware/controller exceptions downstream.

### `src/routes/access/index.js`
- Purpose: Authentication/account routes.
- Main exports: Express router.
- Key responsibilities:
  - Public: `POST /v1/api/shop/signup`, `POST /v1/api/shop/login`
  - Protected (`authenticationV2`): `POST /v1/api/shop/logout`, `POST /v1/api/shop/handlerRefreshToken`
- Error/edge handling: Route handlers wrapped with async error forwarding.

### `src/routes/product/index.js`
- Purpose: Product routes.
- Main exports: Express router.
- Key responsibilities:
  - Protected (`authenticationV2`) for all routes.
  - `POST /v1/api/product` for create.
  - `GET /v1/api/product/drafts/all` for shop draft listing.
- Error/edge handling: Async wrapper applied.

### `src/routes/shop/index.js`
- Purpose: Placeholder module.
- Main exports: UNKNOWN (empty file).
- Key responsibilities: None currently.
- Error/edge handling: N/A.

### `src/controllers/access.controller.js`
- Purpose: HTTP adapter for access use cases.
- Main exports: Controller singleton instance.
- Key responsibilities: Calls `AccessService` methods and returns `SuccessResponse`/`CREATED`.
- Error/edge handling: Each handler wrapped via async handler.

### `src/controllers/product.controller.js`
- Purpose: HTTP adapter for product use cases.
- Main exports: Controller singleton instance.
- Key responsibilities:
  - Creates products via service factory.
  - Retrieves shop drafts using authenticated `req.user.userId`.
- Error/edge handling: Async wrappers; service errors flow to global handler.

### `src/services/access.service.js`
- Purpose: Access-domain business logic.
- Main exports: `AccessService` class (static methods).
- Key responsibilities: signup/login/logout, token issuance and refresh-token reuse detection/rotation.
- Error/edge handling: Throws typed app errors (`BadRequestError`, `AuthFailureError`, `ForbiddenError`).

### `src/services/product.service.js`
- Purpose: Product-domain business logic (factory pattern).
- Main exports: `ProductFactory`.
- Key responsibilities: Delegates creation to type-specific classes (`Electronics`, `Clothings`, `Furniture`) and persists base + subtype docs.
- Error/edge handling: Rejects invalid product type; throws on create failures.

### `src/services/shop.service.js`
- Purpose: Shop lookup helper.
- Main exports: `findByEmail`.
- Key responsibilities: Retrieves projected shop fields for auth flows.
- Error/edge handling: None beyond upstream DB exceptions.

### `src/models/shop.model.js`
- Purpose: Shop persistence schema.
- Main exports: `Shop` model.
- Key responsibilities: Stores account identity, password hash, status, roles.
- Error/edge handling: Email uniqueness and required password enforced by schema.

### `src/models/product.model.js`
- Purpose: Product persistence schema set.
- Main exports: `product`, `clothing`, `electronic`, `furniture` models.
- Key responsibilities: Base product document + subtype collections; slug generation on save.
- Error/edge handling: Required/enum/min-max schema constraints.

### `src/models/keytoken.model.js`
- Purpose: Token key store schema.
- Main exports: `Key` model.
- Key responsibilities: Stores per-user public/private keys and refresh token state.
- Error/edge handling: Required key/token fields at schema level.

### `src/models/apikey.model.js`
- Purpose: API key authorization schema.
- Main exports: `ApiKey` model.
- Key responsibilities: Stores API key status and permission codes.
- Error/edge handling: Unique key constraint and enum-based permissions.

### `src/models/repositories/product.repo.js`
- Purpose: Product query/update repository helpers.
- Main exports: `findAllDraftsForShop`, `publishProductByShop`.
- Key responsibilities: Draft listing with pagination/sort/populate; publish-state transition.
- Error/edge handling: Returns `null` when publish target not found.

### `src/dbs/init.mongodb.js`
- Purpose: MongoDB connection bootstrap.
- Main exports: Singleton DB instance.
- Key responsibilities: Builds Mongo URI from config, connects Mongoose, enables debug, logs connection count.
- Error/edge handling: Catches and logs connection errors.

### `src/configs/config.mongodb.js`
- Purpose: Environment-based app/DB configuration.
- Main exports: Config object selected by `NODE_ENV` (`dev` default).
- Key responsibilities: Maps env vars to runtime DB/app settings.
- Error/edge handling: Falls back to defaults if env vars absent.

### `src/auth/checkAuth.js`
- Purpose: API key and permission guard middleware.
- Main exports: `apiKey`, `permission`, `asyncHandler`.
- Key responsibilities: Validates `x-api-key`, loads permission-bearing key record, enforces required permission.
- Error/edge handling: Returns 403 on missing/invalid API key; middleware-level permission denial response.

### `src/auth/authUtils.js`
- Purpose: JWT token helpers + auth middleware.
- Main exports: `authenticationV2`, `createTokenPair`, `verifyJWT`.
- Key responsibilities: Creates access/refresh tokens, validates headers, resolves key store, sets `req.user` and token context.
- Error/edge handling: Throws typed auth errors for missing headers/key store/invalid token-user match.

### `src/core/error.response.js`
- Purpose: Standardized app error classes.
- Main exports: Error subclasses (`BadRequestError`, `AuthFailureError`, etc.).
- Key responsibilities: Normalizes thrown error types and status mapping.
- Error/edge handling: Central mechanism for typed exceptions.

### `src/core/success.response.js`
- Purpose: Standardized success envelope classes.
- Main exports: `SuccessResponse`, `OK`, `CREATED`.
- Key responsibilities: Consistent response payload shape (`message`, `status`, `metadata`).
- Error/edge handling: N/A.

### `src/helpers/asyncHandler.js`
- Purpose: Async controller wrapper.
- Main exports: `asyncHandler`.
- Key responsibilities: Captures async exceptions and forwards to Express error middleware.
- Error/edge handling: Centralized promise rejection forwarding.

### `.env`
- Purpose: Local environment defaults for dev/pro app + DB.
- Main exports: N/A.
- Key responsibilities: Supplies DB host/port/name and app port by environment.
- Error/edge handling: Actual fallback behavior implemented in config file.

### `docker-compose.yml`
- Purpose: Local MongoDB runtime for development.
- Main exports: N/A.
- Key responsibilities: Starts `mongo:latest`, binds `27017`, persists to `./db_data`.
- Error/edge handling: Container restart policy enabled.

## Data model & types
- `Shop`:
  - Identity/auth entity (`name`, `email`, hashed `password`, `roles`, status flags).
  - Location: `src/models/shop.model.js`.
- `Product` (base):
  - Shared catalog fields and state flags (`isDraft`, `isPublished`, slug, price, quantity, shop link).
  - Location: `src/models/product.model.js`.
- `Clothing` / `Electronic` / `Furniture` (subtypes):
  - Type-specific attributes in dedicated collections.
  - Location: `src/models/product.model.js`.
- `Key`:
  - Token crypto material and refresh-token history for replay protection.
  - Location: `src/models/keytoken.model.js`.
- `ApiKey`:
  - API-level gate for route access and coarse permission codes.
  - Location: `src/models/apikey.model.js`.

## External interactions (if any)
- HTTP clients used:
  - UNKNOWN (no outbound HTTP integrations found in allowed reads).
- Endpoints involved (evidenced):
  - `POST /v1/api/shop/signup`
  - `POST /v1/api/shop/login`
  - `POST /v1/api/shop/logout` (requires auth headers)
  - `POST /v1/api/shop/handlerRefreshToken` (requires refresh token header flow)
  - `POST /v1/api/product` (requires auth headers)
  - `GET /v1/api/product/drafts/all` (requires auth headers)
- Error handling approach:
  - Middleware and controllers throw/forward typed errors; `app.js` global handler serializes final error response.

## What changed (if applicable)
- Summary of changes (tie back to brief/Done-when if present):
  - Artifact review indicates a recent scoped change around `getAllDraftsForShop` in `product.controller`.
  - Goal was to expose authenticated draft retrieval through existing response/auth conventions.
- Why it was changed:
  - To allow shop users to list their own draft products using established controller/service patterns.

## How to extend safely
- Where to add:
  - new types/interfaces: add Mongoose schema/model in `src/models/*` and wire service/repository usage.
  - new HTTP calls: add route in `src/routes/*`, handler in controller, business logic in service.
  - new business rules: service layer first (`src/services/*`), keep controllers thin.
  - new UI behavior: UNKNOWN (no UI layer in current repo scope).
- Do:
  - Keep response envelope via `SuccessResponse`/typed errors.
  - Preserve auth context source (`req.user.userId`) for shop-scoped operations.
  - Add middleware wrapping with `asyncHandler` for new async handlers.
- Don’t:
  - Bypass API key/auth middleware for protected resources.
  - Mix persistence details directly in controllers.
  - Assume `product.service.js` and `product.service.xxx.js` are equivalent without confirming active import path behavior.

## Quick verification checklist
- Install dependencies: `npm install`
- Start Mongo locally: `docker compose up -d`
- Start server: `npm start`
- Smoke-check endpoints with headers:
  - Include `x-api-key`.
  - Include `x-client-id` and `authorization` for protected routes.
  - Include `x-rtoken-id` for refresh flow.
- Validate changed controller syntax (from artifact scope): `node --check src/controllers/product.controller.js`
- Note: `npm test` is currently a placeholder command and does not run real tests.
