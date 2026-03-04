Dispatch: handoff-pipeline (Risk not all L)

# Execution Notes

## Files changed
- Updated: `src/postman/access.post.http`
- Added: `src/postman/product.post.http`
- Added: `src/postman/shop.post.http`

## What was generated
- Access module requests:
  - signup
  - login
  - logout
  - handlerRefreshToken
- Product module requests:
  - createProduct
  - publishProductByShop
  - getAllDraftsForShop
  - getAllPublishForShop
- Shop module:
  - Placeholder file with module note because no endpoints are defined in `src/routes/shop/index.js`.

## Coverage check
- Route declarations found: 8
- Request blocks created for real endpoints: 8
- Coverage result: 8/8

## Verification performed
- Enumerated route declarations with `rg "router\.(get|post|put|patch|delete)" src/routes -n`.
- Listed output files under `src/postman`.
- Manual check that paths/methods match route definitions.
