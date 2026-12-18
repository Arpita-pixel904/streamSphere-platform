import crypto from 'node:crypto';

export function attachRequestContext(req, res, next) {
  const requestId = req.header('x-request-id') || `req-${crypto.randomUUID().slice(0, 8)}`;
  const startedAt = process.hrtime.bigint();

  req.requestId = requestId;
  res.setHeader('x-request-id', requestId);

  const originalWriteHead = res.writeHead.bind(res);
  res.writeHead = function writeHeadWithTiming(statusCode, ...args) {
    if (!res.headersSent) {
      const elapsedMs = Number(process.hrtime.bigint() - startedAt) / 1e6;
      res.setHeader('x-response-time-ms', elapsedMs.toFixed(2));
    }
    return originalWriteHead(statusCode, ...args);
  };

  next();
}

export function errorHandler(err, req, res, _next) {
  const status = Number(err?.status || err?.statusCode || 500);
  const message = status >= 500 ? 'Internal server error' : err.message || 'Request failed';

  res.status(status).json({
    error: message,
    requestId: req.requestId || null,
    timestamp: new Date().toISOString()
  });
}