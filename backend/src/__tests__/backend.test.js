import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import app from '../app.js';
import { resetStore } from '../store/memoryStore.js';

function requestJson(server, method, path, body = null) {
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
          ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {})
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

test('Assessment 2 API contracts and validation', async () => {
  resetStore();
  const server = app.listen(0);

  try {
    const health = await requestJson(server, 'GET', '/health');
    assert.equal(health.status, 200);
    assert.equal(health.data.status, 'ok');

    const creators = await requestJson(server, 'GET', '/api/v1/creators');
    assert.equal(creators.status, 200);
    assert.equal(creators.data.count, 1);

    const badCreator = await requestJson(server, 'POST', '/api/v1/creators', { name: 'A' });
    assert.equal(badCreator.status, 400);

    const createdSub = await requestJson(server, 'POST', '/api/v1/subscriptions', {
      userId: 'usr-01',
      contentId: 'cnt-201',
      planTier: 'PRO'
    });
    assert.equal(createdSub.status, 201);
    assert.equal(createdSub.data.entitlementStatus, 'ACTIVE');

    const aiRes = await requestJson(server, 'POST', '/api/v1/ai/recommend', {
      prompt: 'Recommend evening sci-fi streams'
    });
    assert.equal(aiRes.status, 201);
    assert.equal(aiRes.data.recommendation.suggestedBitrate, '1080p-ABR');
  } finally {
    server.close();
  }
});