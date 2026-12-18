import { Router } from 'express';
import { store } from '../store/memoryStore.js';
import { validateCatalogPayload } from '../validators/schemas.js';

const router = Router();

router.get('/', (req, res) => {
  const { tier, genre } = req.query;
  let items = store.catalog;
  if (tier) items = items.filter((item) => item.tier === tier);
  if (genre) items = items.filter((item) => item.genre.toLowerCase() === String(genre).toLowerCase());
  res.json({ count: items.length, items });
});

router.post('/', (req, res) => {
  const errors = validateCatalogPayload(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  const creatorExists = store.creators.some((c) => c.id === req.body.creatorId);
  if (!creatorExists) {
    return res.status(404).json({ error: 'Creator not found' });
  }

  const content = {
    id: `cnt-${Date.now()}`,
    creatorId: req.body.creatorId,
    title: req.body.title.trim(),
    genre: (req.body.genre || 'General').trim(),
    durationSec: req.body.durationSec,
    tier: req.body.tier || 'STANDARD',
    priceInr: req.body.priceInr ?? 149,
    status: req.body.status || 'PUBLISHED'
  };
  store.catalog.push(content);
  return res.status(201).json(content);
});

export default router;