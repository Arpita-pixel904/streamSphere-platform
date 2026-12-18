# Assessment 10 — Observability, Metrics & TTL Caching

## Deliverables
- `backend/src/middleware/observability.js` — Request correlation IDs (`x-request-id`), response timing header, and centralized JSON error handler.
- `backend/src/cache/ttlCache.js` — In-memory TTL cache (`catalogCache`) with expiration pruning.
- `GET /api/v1/metrics` — Exposes entity counts, cache warm state, and uptime.