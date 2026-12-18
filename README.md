# StreamSphere Platform

Video Content, Playback Entitlements & Subscription Platform (Media & Entertainment / OTT Streaming).

**Repository:** https://github.com/Arpita-pixel904/streamSphere-platform

## Architecture Overview
- **API Gateway / Backend:** Node.js + Express.js (ES Modules, modular routes, validators, orchestrator, repositories, auth, entitlements, playback sessions, rate limiting, webhooks & observability)
- **Domain / Analytics Service:** Python FastAPI (`analytics/app/main.py`)
- **Frontend:** Next.js / React + TypeScript (`StreamSphereConsole`, rewrites in `next.config.ts`)
- **Data Layer:** PostgreSQL (`schema.sql`, `seed.sql`, `pg` connection pool + TTL cache)
- **Containers:** Dockerfiles for `backend`, `analytics`, and `frontend` + `docker-compose.yml`
- **CI/CD & Blueprint:** `.github/workflows/ci.yml` + `render.yaml`
- **Operations & Release:** `docs/runbooks/streamsphere-operations.md`, `scripts/smoke-check.mjs`, `docs/release-checklist.md`, `docs/assessment-15-e2e-deployment.md`
- **Deployment Target:** Render (backend & analytics services via `render.yaml`) + Vercel (frontend)

## Assessment Progress
- [x] **Assessment 01:** Project Foundation, Repository Structure & Baseline Documentation
- [x] **Assessment 02:** Backend APIs, Validation Schemas, AI Orchestrator & Contract Tests
- [x] **Assessment 03:** PostgreSQL Schema, Seed Data, Connection Pool & Repository Layer
- [x] **Assessment 04:** Auth Context, Role Guards & Playback Entitlement Enforcement
- [x] **Assessment 05:** Playback Session Orchestration, Signed Manifest Tokens & Heartbeat Telemetry
- [x] **Assessment 06:** Python FastAPI Streaming Analytics Service & Telemetry Tests
- [x] **Assessment 07:** Next.js Frontend Foundation, Rewrite Proxy & Catalog View
- [x] **Assessment 08:** Creator Studio, Subscription Console, Entitlement Checker & AI Curation UI
- [x] **Assessment 09:** Signed Webhooks, Idempotency Replay, Rate Limiting & Security Headers
- [x] **Assessment 10:** Request Correlation IDs, TTL Caching, Metrics Endpoint & Error Handler
- [x] **Assessment 11:** Dockerfiles & Multi-Service Compose Stack
- [x] **Assessment 12:** GitHub Actions CI/CD Pipeline & Render Blueprint
- [x] **Assessment 13:** Operations Runbook, Incident Playbooks & Smoke Check Script
- [x] **Assessment 14:** Release Packaging, Security Checklist & Handover Docs
- [x] **Assessment 15:** End-to-End Verification, Deployment & Demo Readiness

## Quick Start (Windows `cmd`)
```cmd
cd backend
copy .env.example .env
npm install
npm test