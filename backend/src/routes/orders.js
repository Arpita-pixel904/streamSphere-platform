import { Router } from 'express';
import { store } from '../store/memoryStore.js';
import { validateSubscriptionPayload } from '../validators/schemas.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({ count: store.subscriptions.length, items: store.subscriptions });
});

router.post('/', (req, res) => {
  const errors = validateSubscriptionPayload(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  const content = store.catalog.find((item) => item.id === req.body.contentId);
  if (!content) {
    return res.status(404).json({ error: 'Content not found' });
  }

  const subscription = {
    id: `sub-${Date.now()}`,
    userId: req.body.userId.trim(),
    contentId: content.id,
    planTier: req.body.planTier,
    entitlementStatus: 'ACTIVE',
    amountInr: req.body.planTier === 'FREE' ? 0 : content.priceInr,
    createdAt: new Date().toISOString()
  };
  store.subscriptions.push(subscription);
  return res.status(201).json(subscription);
});

export default router;