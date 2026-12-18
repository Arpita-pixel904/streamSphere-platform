import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

test('Assessment 3 SQL schema includes core StreamSphere tables', () => {
  const schemaPath = path.join(__dirname, '..', 'db', 'schema.sql');
  const sql = fs.readFileSync(schemaPath, 'utf8');

  assert.match(sql, /CREATE TABLE IF NOT EXISTS creators/i);
  assert.match(sql, /CREATE TABLE IF NOT EXISTS catalog_items/i);
  assert.match(sql, /CREATE TABLE IF NOT EXISTS subscriptions/i);
  assert.match(sql, /CREATE TABLE IF NOT EXISTS playback_events/i);
});