# StreamSphere Platform

Video Content, Playback Entitlements & Subscription Platform (Media & Entertainment / OTT Streaming).

**Repository:** https://github.com/Arpita-pixel904/streamSphere-platform

## Architecture Overview
- **API Gateway / Backend:** Node.js + Express.js (ES Modules, modular routes, validators, orchestrator, repositories, auth, entitlements & playback sessions)
- **Domain / Analytics Service:** Python FastAPI (`analytics/app/main.py`)
- **Frontend:** Next.js / React + TypeScript (`frontend/src/app/page.tsx`, rewrites in `next.config.ts`)
- **Data Layer:** PostgreSQL (`schema.sql`, `seed.sql`, `pg` connection pool)
- **Deployment Target:** Render (backend & analytics services via `render.yaml`) + Vercel (frontend)

## Assessment Progress
- [x] **Assessment 01:** Project Foundation, Repository Structure & Baseline Documentation
- [x] **Assessment 02:** Backend APIs, Validation Schemas, AI Orchestrator & Contract Tests
- [x] **Assessment 03:** PostgreSQL Schema, Seed Data, Connection Pool & Repository Layer
- [x] **Assessment 04:** Auth Context, Role Guards & Playback Entitlement Enforcement
- [x] **Assessment 05:** Playback Session Orchestration, Signed Manifest Tokens & Heartbeat Telemetry
- [x] **Assessment 06:** Python FastAPI Streaming Analytics Service & Telemetry Tests
- [x] **Assessment 07:** Next.js Frontend Foundation, Rewrite Proxy & Catalog View
- [ ] Assessment 08–14: Creator Studio, Subscriptions, Player UI, AI Assistant & Infrastructure Modules
- [ ] Assessment 15: End-to-End Verification, Deployment & Demo Readiness

## Quick Start (Windows `cmd`)
```cmd
cd backend
copy .env.example .env
npm install
npm test