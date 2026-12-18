# StreamSphere Platform — Operations & Incident Runbook

## Service Topology
- **Backend API (`streamsphere-backend`):** Node.js + Express (`GET /health`, `GET /api/v1/metrics`, `/api/v1/catalog`, `/api/v1/subscriptions`, `/api/v1/playback`, `/api/v1/webhooks`, `/api/v1/ai`)
- **Analytics Service (`streamsphere-analytics`):** Python FastAPI (`GET /health`, `POST /api/v1/analytics/events`, `GET /api/v1/analytics/summary`)
- **Frontend (`streamsphere-platform`):** Next.js App Router with single-origin rewrites (`BACKEND_INTERNAL_URL`, `ANALYTICS_INTERNAL_URL`)

## Common Incident Playbooks
1. **HTTP 401 on `/api/v1/webhooks/billing`:** Verify `WEBHOOK_SECRET` matches the sender and recompute HMAC-SHA256 over the exact JSON body.
2. **HTTP 403 on `/api/v1/playback/sessions`:** Confirm active entitlement in `subscriptions` or verify user `planTier` (`FREE`, `STANDARD`, `PRO`).
3. **HTTP 429 from Rate Limiter:** Inspect burst traffic for `x-user-id` / client IP and allow sliding window reset (`60s`).
4. **Slow cold starts on Render free tier:** Trigger `/health` warmup and verify no duplicate free-tier PostgreSQL instances are provisioned.