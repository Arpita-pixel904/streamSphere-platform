import crypto from 'node:crypto';
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import app from '../app.js';
import { resetStore } from '../store/memoryStore.js';
import { resetWebhookEvents } from '../routes/webhooks.js';

function requestJson(server, method, path, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: server.address().port,
        path,
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {}),
          ...headers
        }
      },
      (res) => {
        let raw = '';
        res.on('data', (chunk) => (raw += chunk));
        res.on('end', () => resolve({ status: res.statusCode, data: JSON.parse(raw || '{}') }));
      }
    );
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

test('Assessment 9 signed webhook ingestion and idempotent replay', async () => {
  resetStore();
  resetWebhookEvents();
  const server = app.listen(0);

  try {
    const secret = process.env.WEBHOOK_SECRET || 'streamsphere-webhook-secret';
    const body = { eventId: 'evt-901', eventType: 'INVOICE_PAID' };
    const sig = crypto.createHmac('sha256', secret).update(JSON.stringify(body)).digest('hex');

    const badSig = await requestJson(server, 'POST', '/api/v1/webhooks/billing', body, {
      'x-streamsphere-signature': 'invalid'
    });
    assert.equal(badSig.status, 401);

    const first = await requestJson(server, 'POST', '/api/v1/webhooks/billing', body, {
      'x-streamsphere-signature': sig
    });
    assert.equal(first.status, 202);
    assert.equal(first.data.idempotentReplay, false);

    const replay = await requestJson(server, 'POST', '/api/v1/webhooks/billing', body, {
      'x-streamsphere-signature': sig
    });
    assert.equal(replay.status, 200);
    assert.equal(replay.data.idempotentReplay, true);
  } finally {
    server.close();
  }
});