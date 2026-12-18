# Assessment 05 — Playback Sessions & ABR Workflows

## Endpoints
- `POST /api/v1/playback/sessions` — Checks entitlements and issues signed HLS manifest session token + ABR profile (`720p-ABR`, `1080p-ABR`, `4K-HDR-ABR`).
- `POST /api/v1/playback/sessions/:sessionId/heartbeat` — Records watch-time progress increments.