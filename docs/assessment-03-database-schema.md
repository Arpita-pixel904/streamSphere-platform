# Assessment 03 — Database Schema & Persistence Layer

## Tables
- `creators` — Content partner profiles and revenue-share rules
- `catalog_items` — Video catalog with tier (`FREE`, `STANDARD`, `PRO`) and status constraints
- `subscriptions` — Active user playback entitlements
- `playback_events` — Bitrate and watch-time telemetry

## Setup (Local PostgreSQL / pgAdmin)
1. Create database `streamsphere`.
2. Execute `backend/src/db/schema.sql`.
3. Execute `backend/src/db/seed.sql`.