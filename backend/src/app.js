import express from 'express';
import cors from 'cors';
import { attachAuthContext } from './middleware/auth.js';
import { createRateLimiter } from './middleware/rateLimit.js';
import { attachRequestContext, errorHandler } from './middleware/observability.js';
import { catalogCache } from './cache/ttlCache.js';
import { canStreamContent } from './services/entitlementService.js';
import { store } from './store/memoryStore.js';
import sellersRouter from './routes/sellers.js';
import catalogRouter from './routes/catalog.js';
import ordersRouter from './routes/orders.js';
import aiRouter from './routes/ai.js';
import playbackRouter from './routes/playback.js';
import webhooksRouter from './routes/webhooks.js';

const app = express();

app.use(cors());
app.use(attachRequestContext);
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});
app.use(express.json({ limit: '1mb' }));
app.use(attachAuthContext);
app.use(createRateLimiter({ windowMs: 60_000, maxRequests: 180 }));

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'streamsphere-backend',
    assessment: 10,
    requestId: req.requestId
  });
});

app.get('/api/v1/metrics', (req, res) => {
  const cachedCatalog = catalogCache.get('catalog:all');
  res.json({
    requestId: req.requestId,
    counts: {
      creators: store.creators.length,
      catalog: store.catalog.length,
      subscriptions: store.subscriptions.length,
      aiLogs: store.aiLogs.length
    },
    cache: {
      catalogWarm: Boolean(cachedCatalog)
    },
    uptimeSec: Math.round(process.uptime())
  });
});

app.post('/api/v1/entitlements/check', (req, res) => {
  const { contentId, planTier } = req.body || {};
  const content = store.catalog.find((item) => item.id === contentId);

  if (!content) {
    return res.status(404).json({ error: 'Content not found' });
  }

  const userId = req.auth?.userId || 'usr-guest';
  const effectiveTier = planTier || req.auth?.planTier || 'FREE';
  const hasActiveSubscription = store.subscriptions.some(
    (sub) =>
      sub.userId === userId &&
      sub.contentId === content.id &&
      sub.entitlementStatus === 'ACTIVE'
  );

  const decision = canStreamContent({
    planTier: effectiveTier,
    contentTier: content.tier,
    hasActiveSubscription
  });

  return res.json({
    userId,
    contentId: content.id,
    contentTier: content.tier,
    planTier: effectiveTier,
    ...decision
  });
});

app.use('/api/v1/creators', sellersRouter);
app.use('/api/v1/catalog', catalogRouter);
app.use('/api/v1/subscriptions', ordersRouter);
app.use('/api/v1/playback', playbackRouter);
app.use('/api/v1/webhooks', webhooksRouter);
app.use('/api/v1/ai', aiRouter);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found', requestId: req.requestId });
});

app.use(errorHandler);

export default app;