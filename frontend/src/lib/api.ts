export interface CatalogItem {
  id: string;
  creatorId: string;
  title: string;
  genre: string;
  durationSec: number;
  tier: 'FREE' | 'STANDARD' | 'PRO';
  priceInr: number;
  status: string;
}

export interface SubscriptionRecord {
  id: string;
  userId: string;
  contentId: string;
  planTier: 'FREE' | 'STANDARD' | 'PRO';
  entitlementStatus: string;
  amountInr: number;
  createdAt: string;
}

export interface EntitlementResult {
  userId: string;
  contentId: string;
  contentTier: string;
  planTier: string;
  allowed: boolean;
  reason: string;
}

export interface AiRecommendationResult {
  provider: string;
  model: string;
  prompt: string;
  recommendation: {
    summary: string;
    suggestedBitrate: string;
    confidence: number;
  };
  generatedAt: string;
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || '';

export async function fetchCatalog(): Promise<CatalogItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/catalog`, { cache: 'no-store' });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.items) ? data.items : [];
  } catch {
    return [];
  }
}

export async function createSubscription(payload: {
  userId: string;
  contentId: string;
  planTier: 'FREE' | 'STANDARD' | 'PRO';
}): Promise<SubscriptionRecord> {
  const res = await fetch(`${API_BASE}/api/v1/subscriptions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Failed to create subscription');
  }
  return data;
}

export async function checkEntitlement(payload: {
  userId: string;
  contentId: string;
  planTier: 'FREE' | 'STANDARD' | 'PRO';
}): Promise<EntitlementResult> {
  const res = await fetch(`${API_BASE}/api/v1/entitlements/check`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-user-id': payload.userId,
      'x-plan-tier': payload.planTier
    },
    body: JSON.stringify({ contentId: payload.contentId, planTier: payload.planTier })
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Entitlement check failed');
  }
  return data;
}

export async function requestAiRecommendation(prompt: string): Promise<AiRecommendationResult> {
  const res = await fetch(`${API_BASE}/api/v1/ai/recommend`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt })
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'AI recommendation failed');
  }
  return data;
}