# Assessment 02 — Backend APIs & Contracts

## Endpoints
- `GET /health` — Service health & active assessment
- `GET /api/v1/creators` & `POST /api/v1/creators` — Creator / content-partner registry
- `GET /api/v1/catalog` & `POST /api/v1/catalog` — Stream catalog with `tier` and `genre` filters
- `GET /api/v1/subscriptions` & `POST /api/v1/subscriptions` — Entitlement & subscription creation
- `POST /api/v1/ai/recommend` & `GET /api/v1/ai/history` — AI playback curation orchestrator

## Validation Rules
- Missing/invalid payloads return HTTP `400` with `details`.
- Unknown `creatorId` or `contentId` references return HTTP `404`.