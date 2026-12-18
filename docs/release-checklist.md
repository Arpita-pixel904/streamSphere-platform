# StreamSphere Platform — Release & Security Checklist

## Repository & Hygiene
- [x] Remote configured: `https://github.com/Arpita-pixel904/streamSphere-platform`
- [x] `node_modules/`, `.next/`, `__pycache__/`, and `.env` excluded via `.gitignore` (no >100 MB artifacts)
- [x] Root `README.md` updated for Assessments 01–14

## Backend & Security
- [x] Input validation in `backend/src/validators/schemas.js`
- [x] Auth context & RBAC middleware (`backend/src/middleware/auth.js`)
- [x] Rate limiter (`backend/src/middleware/rateLimit.js`) & security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`)
- [x] Timing-safe HMAC-SHA256 webhook signature check & idempotency replay (`backend/src/routes/webhooks.js`)
- [x] Correlation IDs (`x-request-id`), response timing, and centralized error handler (`backend/src/middleware/observability.js`)

## Analytics & Frontend
- [x] FastAPI endpoints tested via `pytest` (`analytics/tests/test_analytics.py`)
- [x] Next.js App Router rewrites (`BACKEND_INTERNAL_URL`, `ANALYTICS_INTERNAL_URL`) and CSS declaration (`frontend/src/global.d.ts`)

## Deployment Targets
- [ ] Render Blueprint synced (`streamsphere-backend`, `streamsphere-analytics`; single PostgreSQL instance, no duplicate free-tier DBs)
- [ ] Vercel frontend deployed with rewrites pointing to Render services