const request = require('supertest');
const app = require('../app');

test('GET / returns KT3 App', async () => {
  const res = await request(app).get('/');
  expect(res.status).toBe(200);
  expect(res.text).toBe('KT3 App');
});

test('GET /health returns ok', async () => {
  const res = await request(app).get('/health');
  expect(res.body).toEqual({ status: 'ok' });
});

test('database is reachable', async () => {
  const { Client } = require('pg');
  const client = new Client({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || 'test',
    password: process.env.DB_PASSWORD || 'test',
    database: process.env.DB_NAME || 'testdb',
  });
  await client.connect();
  const r = await client.query('SELECT 1 AS n');
  expect(r.rows[0].n).toBe(1);
  await client.end();
});