const TIER_RANK = {
  FREE: 1,
  STANDARD: 2,
  PRO: 3
};

export function canStreamContent({ planTier, contentTier, hasActiveSubscription = false }) {
  const normalizedPlan = String(planTier || 'FREE').toUpperCase();
  const normalizedContent = String(contentTier || 'FREE').toUpperCase();

  if (normalizedContent === 'FREE') {
    return { allowed: true, reason: 'FREE_CONTENT' };
  }

  if (hasActiveSubscription) {
    return { allowed: true, reason: 'ACTIVE_SUBSCRIPTION' };
  }

  const allowed = (TIER_RANK[normalizedPlan] || 0) >= (TIER_RANK[normalizedContent] || 99);
  return {
    allowed,
    reason: allowed ? 'PLAN_TIER_INCLUDED' : 'UPGRADE_REQUIRED'
  };
}