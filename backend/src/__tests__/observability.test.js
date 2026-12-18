import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import app from '../app.js';
import { resetStore } from '../store/memoryStore.js';
import { catalogCache } from '../cache/ttlCache.js';

function requestJson(server, method, path, headers = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: server.address().port,
        path,
        method,
        headers
      },
      (res) => {
        let raw = '';
        res.on('data', (chunk) => (raw += chunk));
        res.on('end', () =>
          resolve({
            status: res.statusCode,
            headers: res.headers,
            data: JSON.parse(raw || '{}')
          })
        );
      }
    );
    req.on('error', reject);
    req.end();
  });
}

test('Assessment 10 correlation IDs, TTL cache, and metrics endpoint', async () => {
  resetStore();
  catalogCache.clear();
  catalogCache.set('catalog:all', [{ id: 'cnt-201' }], 60_000);

  const server = app.listen(0);
  try {
    const res = await requestJson(server, 'GET', '/api/v1/metrics', {
      'x-request-id': 'req-test-10'
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers['x-request-id'], 'req-test-10');
    assert.equal(res.data.cache.catalogWarm, true);
    assert.equal(res.data.counts.catalog, 1);
  } finally {
    server.close();
  }
});