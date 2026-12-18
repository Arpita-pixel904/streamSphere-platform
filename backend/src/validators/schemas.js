const ALLOWED_TIERS = new Set(['FREE', 'STANDARD', 'PRO']);
const ALLOWED_STATUSES = new Set(['DRAFT', 'PUBLISHED', 'ARCHIVED']);

export function validateCreatorPayload(body) {
  const errors = [];
  if (!body || typeof body.name !== 'string' || body.name.trim().length < 2) {
    errors.push('name must be at least 2 characters');
  }
  if (!body || typeof body.region !== 'string' || body.region.trim().length < 2) {
    errors.push('region is required');
  }
  const share = body?.revenueSharePct ?? 70;
  if (typeof share !== 'number' || share < 0 || share > 100) {
    errors.push('revenueSharePct must be between 0 and 100');
  }
  return errors;
}

export function validateCatalogPayload(body) {
  const errors = [];
  if (!body || typeof body.creatorId !== 'string' || !body.creatorId.trim()) {
    errors.push('creatorId is required');
  }
  if (!body || typeof body.title !== 'string' || body.title.trim().length < 2) {
    errors.push('title must be at least 2 characters');
  }
  if (typeof body?.durationSec !== 'number' || body.durationSec <= 0) {
    errors.push('durationSec must be a positive number');
  }
  if (body?.tier && !ALLOWED_TIERS.has(body.tier)) {
    errors.push('tier must be FREE, STANDARD, or PRO');
  }
  if (body?.status && !ALLOWED_STATUSES.has(body.status)) {
    errors.push('status must be DRAFT, PUBLISHED, or ARCHIVED');
  }
  return errors;
}

export function validateSubscriptionPayload(body) {
  const errors = [];
  if (!body || typeof body.userId !== 'string' || !body.userId.trim()) {
    errors.push('userId is required');
  }
  if (!body || typeof body.contentId !== 'string' || !body.contentId.trim()) {
    errors.push('contentId is required');
  }
  if (!ALLOWED_TIERS.has(body?.planTier)) {
    errors.push('planTier must be FREE, STANDARD, or PRO');
  }
  return errors;
}

export function validateAiPromptPayload(body) {
  const errors = [];
  if (!body || typeof body.prompt !== 'string' || body.prompt.trim().length < 3) {
    errors.push('prompt must be at least 3 characters');
  }
  return errors;
}