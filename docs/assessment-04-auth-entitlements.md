# Assessment 04 — Auth Context & Playback Entitlements

## Components
- `backend/src/middleware/auth.js` — Parses `x-user-id`, `x-user-role`, `x-plan-tier` and enforces `requireRole`.
- `backend/src/services/entitlementService.js` — Evaluates `FREE`, `STANDARD`, and `PRO` playback access plus active subscriptions.
- `POST /api/v1/entitlements/check` — Returns `allowed` and `reason` (`FREE_CONTENT`, `ACTIVE_SUBSCRIPTION`, `PLAN_TIER_INCLUDED`, or `UPGRADE_REQUIRED`).