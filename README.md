# StreamSphere Platform

Video Content, Playback Entitlements & Subscription Platform (Media & Entertainment / OTT Streaming).

**Repository:** https://github.com/Arpita-pixel904/streamSphere-platform

## Architecture Overview
- **API Gateway / Backend:** Node.js + Express.js (ES Modules, modular routes, validators, orchestrator, repositories)
- **Domain / Analytics Service:** Python FastAPI
- **Frontend:** Next.js / React + TypeScript
- **Data Layer:** PostgreSQL (`schema.sql`, `seed.sql`, `pg` connection pool)
- **Deployment Target:** Render (backend & analytics services via `render.yaml`) + Vercel (frontend)

## Assessment Progress
- [x] **Assessment 01:** Project Foundation, Repository Structure & Baseline Documentation
- [x] **Assessment 02:** Backend APIs, Validation Schemas, AI Orchestrator & Contract Tests
- [x] **Assessment 03:** PostgreSQL Schema, Seed Data, Connection Pool & Repository Layer
- [ ] Assessment 04–14: Frontend, Analytics, Streaming Entitlements, Media & Infrastructure Modules
- [ ] Assessment 15: End-to-End Verification, Deployment & Demo Readiness

## Quick Start (Windows `cmd`)
```cmd
cd backend
copy .env.example .env
npm install
npm test