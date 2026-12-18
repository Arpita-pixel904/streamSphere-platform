# StreamSphere Platform

Video Content, Playback Entitlements & Subscription Platform (Media & Entertainment / OTT Streaming).

**Repository:** https://github.com/Arpita-pixel904/streamSphere-platform

## Architecture Overview
- **API Gateway / Backend:** Node.js + Express.js (ES Modules, modular routes, validators, orchestrator, repositories, auth, entitlements, playback sessions, rate limiting, webhooks & observability)
- **Domain / Analytics Service:** Python FastAPI (`analytics/app/main.py`)
- **Frontend:** Next.js / React + TypeScript (`StreamSphereConsole`, rewrites in `next.config.ts`)
- **Data Layer:** PostgreSQL (`schema.sql`, `seed.sql`, `pg` connection pool + TTL cache)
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
- [ ] Assessment 11–14: Dockerfiles, Compose, CI/CD & Render Blueprint
- [ ] Assessment 15: End-to-End Verification, Deployment & Demo Readiness

## Quick Start (Windows `cmd`)
```cmd
cd backend
copy .env.example .env
npm install
npm test