# Investigation

- Dispatch decision: `handoff-pipeline` (ticket risks include `M`).
- ACTIVE_RUN: `20260304_170757`
- Sources reviewed:
  - `src/routes/index.js`
  - `src/routes/access/index.js`
  - `src/routes/product/index.js`
  - `src/routes/shop/index.js`
  - `src/postman/access.post.http`

## Route inventory

Base mount from `src/routes/index.js`:
- `router.use('/v1/api', require('./access'))`
- `router.use('/v1/api/product', require('./product'))`

Resolved endpoints:
1) `POST /v1/api/shop/signup` (access)
2) `POST /v1/api/shop/login` (access)
3) `POST /v1/api/shop/logout` (access, authenticated)
4) `POST /v1/api/shop/handlerRefreshToken` (access, authenticated)
5) `POST /v1/api/product` (product, authenticated)
6) `POST /v1/api/product/public/:id` (product, authenticated)
7) `GET /v1/api/product/drafts/all` (product, authenticated)
8) `GET /v1/api/product/published/all` (product, authenticated)

Notes:
- `src/routes/shop/index.js` currently has no declared routes.
- Global middleware in `src/routes/index.js` suggests all requests include `x-api-key`.
