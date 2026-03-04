# Brief

## Objective
Generate REST client files in `src/postman/` for all existing routes, grouped per module, matching `access.post.http` structure.

## Execution plan
1) Normalize `access.post.http` into reusable variable-based template.
2) Add `product.post.http` with all product module endpoints.
3) Add `shop.post.http` placeholder for module consistency because route file is currently empty.
4) Verify route-to-request coverage against `src/routes/**/index.js`.

## Constraints applied
- Keep base URL variable as requested: `@url_dev=http://localhost:3056/v1/api`.
- Include auth-capable headers in protected endpoints (`x-api-key`, `x-client-id`, `authorization`, and `x-rtoken-id` where needed).
- No controller/route code changes.
