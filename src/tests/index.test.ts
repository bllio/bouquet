import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';

import { app } from '../app.ts';

describe('GET /', () => {
  it(`responds with OK`, async () => {
    const response = await request(app)
      .get('/')
      .expect('Content-Type', /text/)
      .expect(200);
    assert.equal(response.text, 'OK');
  });

  it(`responds with 'Resource not found' when endpoint does not exist`, async () => {
    const response = await request(app)
      .get('/something')
      .expect('Content-Type', /json/)
      .expect(404);
    assert.deepStrictEqual(response.body, { error: 'Resource not found' });
  });
});

describe('GET /api', () => {
  it(`responds with 'Resource not found' when endpoint does not exist`, async () => {
    const response = await request(app)
      .get('/api/fruits')
      .expect('Content-Type', /json/)
      .expect(404);
    assert.deepStrictEqual(response.body, { error: 'Resource not found' });
  });
});
