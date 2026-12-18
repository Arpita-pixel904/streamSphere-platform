import crypto from 'node:crypto';
import { store } from '../store/memoryStore.js';
import { canStreamContent } from './entitlementService.js';

const activeSessions = new Map();

export function createPlaybackSession({ userId, contentId, planTier, device = 'web' }) {
  const content = store.catalog.find((item) => item.id === contentId);
  if (!content) {
    return { error: 'Content not found', status: 404 };
  }

  const hasActiveSubscription = store.subscriptions.some(
    (sub) =>
      sub.userId === userId &&
      sub.contentId === content.id &&
      sub.entitlementStatus === 'ACTIVE'
  );

  const entitlement = canStreamContent({
    planTier,
    contentTier: content.tier,
    hasActiveSubscription
  });

  if (!entitlement.allowed) {
    return {
      error: 'Playback denied',
      status: 403,
      details: entitlement
    };
  }

  const sessionId = `pb-${crypto.randomUUID().slice(0, 8)}`;
  const token = crypto.createHmac('sha256', process.env.PLAYBACK_SECRET || 'streamsphere-dev-secret')
    .update(`${sessionId}:${userId}:${content.id}`)
    .digest('hex')
    .slice(0, 24);

  const session = {
    sessionId,
    userId,
    contentId: content.id,
    device,
    bitrateProfile: planTier === 'PRO' ? '4K-HDR-ABR' : planTier === 'STANDARD' ? '1080p-ABR' : '720p-ABR',
    manifestUrl: `https://cdn.streamsphere.local/hls/${content.id}/master.m3u8?token=${token}`,
    status: 'ACTIVE',
    watchedSec: 0,
    createdAt: new Date().toISOString()
  };

  activeSessions.set(sessionId, session);
  return { status: 201, session };
}

export function recordHeartbeat({ sessionId, deltaSec }) {
  const session = activeSessions.get(sessionId);
  if (!session) {
    return { error: 'Playback session not found', status: 404 };
  }

  const safeDelta = Math.max(0, Number(deltaSec) || 0);
  session.watchedSec += safeDelta;
  session.lastHeartbeatAt = new Date().toISOString();
  return { status: 200, session };
}

export function resetPlaybackSessions() {
  activeSessions.clear();
}