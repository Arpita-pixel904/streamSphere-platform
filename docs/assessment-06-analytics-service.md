# Assessment 06 — Streaming Analytics Service (FastAPI)

## Endpoints
- `GET /health` — Service health & active assessment
- `POST /api/v1/analytics/events` — Validates and ingests playback telemetry + computes completion percentage
- `GET /api/v1/analytics/summary` — Returns unique viewers, average completion %, and ABR bitrate breakdown