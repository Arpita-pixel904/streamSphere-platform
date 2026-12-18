import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import app from '../app.js';
import { resetStore } from '../store/memoryStore.js';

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

test('Assessment 4 playback entitlement enforcement', async () => {
  resetStore();
  const server = app.listen(0);

  try {
    const denied = await requestJson(
      server,
      'POST',
      '/api/v1/entitlements/check',
      { contentId: 'cnt-201' },
      { 'x-user-id': 'usr-01', 'x-plan-tier': 'FREE' }
    );
    assert.equal(denied.status, 200);
    assert.equal(denied.data.allowed, false);
    assert.equal(denied.data.reason, 'UPGRADE_REQUIRED');

    await requestJson(
      server,
      'POST',
      '/api/v1/subscriptions',
      { userId: 'usr-01', contentId: 'cnt-201', planTier: 'PRO' }
    );

    const allowed = await requestJson(
      server,
      'POST',
      '/api/v1/entitlements/check',
      { contentId: 'cnt-201' },
      { 'x-user-id': 'usr-01', 'x-plan-tier': 'FREE' }
    );
    assert.equal(allowed.status, 200);
    assert.equal(allowed.data.allowed, true);
    assert.equal(allowed.data.reason, 'ACTIVE_SUBSCRIPTION');
  } finally {
    server.close();
  }
});