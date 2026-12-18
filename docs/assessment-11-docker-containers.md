# Assessment 11 — Dockerfiles & Local Compose Stack

## Containers
- `backend/Dockerfile` — Node.js 22 Alpine Express API with `/health` check on port `4000`.
- `analytics/Dockerfile` — Python 3.12 FastAPI streaming analytics service on port `8000`.
- `frontend/Dockerfile` — Multi-stage Next.js production build on port `3000`.
- `docker-compose.yml` — Wires `postgres` (with `schema.sql` & `seed.sql`), `backend`, `analytics`, and `frontend`.