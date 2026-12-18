# Assessment 09 — Webhooks, Idempotency & Security Hardening

## Deliverables
- `backend/src/middleware/rateLimit.js` — Per-actor sliding-window rate limiter (`429 Too many requests`).
- `backend/src/routes/webhooks.js` — HMAC-SHA256 webhook signature verification (`timingSafeEqual`) and idempotent replay handling (`202` then `200`).
- Security response headers in `backend/src/app.js` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).