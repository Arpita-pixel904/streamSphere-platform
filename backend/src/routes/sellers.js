import { Router } from 'express';
import { store } from '../store/memoryStore.js';
import { validateCreatorPayload } from '../validators/schemas.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({ count: store.creators.length, items: store.creators });
});

router.post('/', (req, res) => {
  const errors = validateCreatorPayload(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  const creator = {
    id: `crt-${Date.now()}`,
    name: req.body.name.trim(),
    region: req.body.region.trim().toUpperCase(),
    verified: Boolean(req.body.verified),
    revenueSharePct: req.body.revenueSharePct ?? 70
  };
  store.creators.push(creator);
  return res.status(201).json(creator);
});

export default router;