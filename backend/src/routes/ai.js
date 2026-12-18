import { Router } from 'express';
import { store } from '../store/memoryStore.js';
import { generateStreamingRecommendation } from '../services/llmOrchestrator.js';
import { validateAiPromptPayload } from '../validators/schemas.js';

const router = Router();

router.get('/history', (_req, res) => {
  res.json({ count: store.aiLogs.length, items: store.aiLogs });
});

router.post('/recommend', async (req, res) => {
  const errors = validateAiPromptPayload(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  const result = await generateStreamingRecommendation({
    prompt: req.body.prompt,
    context: req.body.context || {}
  });
  store.aiLogs.push(result);
  return res.status(201).json(result);
});

export default router;