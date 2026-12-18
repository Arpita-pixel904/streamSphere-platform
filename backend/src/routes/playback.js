import { Router } from 'express';
import { createPlaybackSession, recordHeartbeat } from '../services/playbackService.js';

const router = Router();

router.post('/sessions', (req, res) => {
  const userId = req.body?.userId || req.auth?.userId || 'usr-guest';
  const planTier = req.body?.planTier || req.auth?.planTier || 'FREE';
  const { contentId, device } = req.body || {};

  if (!contentId) {
    return res.status(400).json({ error: 'Validation failed', details: ['contentId is required'] });
  }

  const result = createPlaybackSession({ userId, contentId, planTier, device });
  if (result.error) {
    return res.status(result.status).json({ error: result.error, details: result.details });
  }

  return res.status(result.status).json(result.session);
});

router.post('/sessions/:sessionId/heartbeat', (req, res) => {
  const result = recordHeartbeat({
    sessionId: req.params.sessionId,
    deltaSec: req.body?.deltaSec
  });

  if (result.error) {
    return res.status(result.status).json({ error: result.error });
  }

  return res.status(result.status).json(result.session);
});

export default router;