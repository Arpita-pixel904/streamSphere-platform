const buckets = new Map();

export function createRateLimiter({ windowMs = 60_000, maxRequests = 120 } = {}) {
  return (req, res, next) => {
    const key = req.header('x-user-id') || req.ip || 'anonymous';
    const now = Date.now();
    const existing = buckets.get(key);

    if (!existing || now - existing.windowStart >= windowMs) {
      buckets.set(key, { windowStart: now, count: 1 });
      return next();
    }

    existing.count += 1;
    if (existing.count > maxRequests) {
      return res.status(429).json({
        error: 'Too many requests',
        retryAfterSec: Math.ceil((windowMs - (now - existing.windowStart)) / 1000)
      });
    }

    return next();
  };
}

export function resetRateLimiter() {
  buckets.clear();
}