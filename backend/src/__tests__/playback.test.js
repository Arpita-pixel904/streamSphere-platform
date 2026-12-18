import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import app from '../app.js';
import { resetStore } from '../store/memoryStore.js';
import { resetPlaybackSessions } from '../services/playbackService.js';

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

test('Assessment 5 playback session lifecycle and heartbeat', async () => {
  resetStore();
  resetPlaybackSessions();
  const server = app.listen(0);

  try {
    const denied = await requestJson(server, 'POST', '/api/v1/playback/sessions', {
      userId: 'usr-09',
      contentId: 'cnt-201',
      planTier: 'FREE'
    });
    assert.equal(denied.status, 403);

    const session = await requestJson(server, 'POST', '/api/v1/playback/sessions', {
      userId: 'usr-09',
      contentId: 'cnt-201',
      planTier: 'PRO',
      device: 'smart-tv'
    });
    assert.equal(session.status, 201);
    assert.equal(session.data.bitrateProfile, '4K-HDR-ABR');

    const hb = await requestJson(
      server,
      'POST',
      `/api/v1/playback/sessions/${session.data.sessionId}/heartbeat`,
      { deltaSec: 30 }
    );
    assert.equal(hb.status, 200);
    assert.equal(hb.data.watchedSec, 30);
  } finally {
    server.close();
  }
});