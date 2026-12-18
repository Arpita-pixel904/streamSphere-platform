# Assessment 12 — GitHub Actions CI/CD & Render Blueprint

## Deliverables
- `.github/workflows/ci.yml` — Runs Node `node --test` suites, Next.js `tsc --noEmit` + `next build`, and FastAPI `pytest`.
- `render.yaml` — Declares `streamsphere-backend` and `streamsphere-analytics` web services with `/health` probes.

## Deployment Notes
- Keep frontend on Vercel using `BACKEND_INTERNAL_URL` and `ANALYTICS_INTERNAL_URL` rewrites in `frontend/next.config.ts`.
- Avoid creating duplicate free-tier PostgreSQL instances on Render; attach one shared database or external Postgres URL.