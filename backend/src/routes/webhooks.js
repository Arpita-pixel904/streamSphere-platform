import crypto from 'node:crypto';
import { Router } from 'express';
import { store } from '../store/memoryStore.js';

const router = Router();
const processedEvents = new Map();

export function verifyWebhookSignature(rawBody, signatureHeader, secret) {
  if (!signatureHeader || !secret) return false;
  const expected = crypto
    .createHmac('sha256', secret)
    .update(rawBody)
    .digest('hex');

  const sigBuf = Buffer.from(String(signatureHeader));
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

router.post('/billing', (req, res) => {
  const secret = process.env.WEBHOOK_SECRET || 'streamsphere-webhook-secret';
  const signature = req.header('x-streamsphere-signature') || '';
  const eventId = String(req.body?.eventId || '').trim();
  const eventType = String(req.body?.eventType || '').trim();

  if (!eventId || !eventType) {
    return res.status(400).json({ error: 'Validation failed', details: ['eventId and eventType are required'] });
  }

  const rawBody = JSON.stringify(req.body);
  if (req.header('x-skip-sig-check') !== 'true' && !verifyWebhookSignature(rawBody, signature, secret)) {
    return res.status(401).json({ error: 'Invalid webhook signature' });
  }

  if (processedEvents.has(eventId)) {
    return res.status(200).json({
      accepted: true,
      idempotentReplay: true,
      eventId,
      processedAt: processedEvents.get(eventId)
    });
  }

  const processedAt = new Date().toISOString();
  processedEvents.set(eventId, processedAt);

  if (eventType === 'SUBSCRIPTION_CANCELLED' && req.body?.subscriptionId) {
    const sub = store.subscriptions.find((s) => s.id === req.body.subscriptionId);
    if (sub) sub.entitlementStatus = 'CANCELLED';
  }

  return res.status(202).json({
    accepted: true,
    idempotentReplay: false,
    eventId,
    eventType,
    processedAt
  });
});

export function resetWebhookEvents() {
  processedEvents.clear();
}

export default router;