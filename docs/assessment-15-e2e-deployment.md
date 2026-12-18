# Assessment 15 — End-to-End Verification & Deployment Readiness

## Pre-Deploy Verification
1. **Backend contract & integration tests:**
   `cd backend && node --test src/__tests__/*.test.js`
2. **Analytics tests:**
   `set PYTHONPATH=. && pytest analytics\tests\test_analytics.py`
3. **Frontend typecheck & build:**
   `cd frontend && npx tsc --noEmit && npm run build`
4. **Smoke checks (local or deployed):**
   `node scripts\smoke-check.mjs`

## Render Blueprint Deployment (`streamsphere-backend` & `streamsphere-analytics`)
1. Render Dashboard mein **New -> Blueprint** select karo aur `Arpita-pixel904/streamSphere-platform` connect karo.
2. `render.yaml` se `streamsphere-backend` aur `streamsphere-analytics` deploy karo.
3. Agar PostgreSQL use kar rahe ho, toh free-tier duplicate database avoid karne ke liye ek hi shared instance ya existing external `DATABASE_URL` attach karo.
4. Dono services ke `/health` endpoints verify karo.

## Vercel Frontend Deployment (`streamSphere-platform.vercel.app`)
1. Vercel par `Arpita-pixel904/streamSphere-platform` import karo aur **Root Directory** = `frontend` set karo.
2. Environment variables add karo:
   - `BACKEND_INTERNAL_URL` = `https://<your-streamsphere-backend>.onrender.com`
   - `ANALYTICS_INTERNAL_URL` = `https://<your-streamsphere-analytics>.onrender.com`
3. Deploy ke baad `/`, Catalog, Subscriptions, Creator Studio, aur AI Curator tabs verify karo.