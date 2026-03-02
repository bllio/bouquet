import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import knex, { type Knex } from 'knex';
import request from 'supertest';

import { app } from '../app.ts';
import config from '../data/knexfile.ts';

let qb: Knex = knex(config['testing']!);

describe('/api/flowers', () => {
  before(async () => {
    await qb.migrate.latest();
    await qb.seed.run();
  });

  after(async () => {
    await qb.migrate.rollback();
    await qb.destroy();
  });

  describe('GET /api/flowers', () => {
    it('responds with an array of flowers', async () => {
      const response = await request(app)
        .get('/api/flowers')
        .expect('Content-Type', /json/)
        .expect(200);
      assert(Array.isArray(response.body));
    });
  });

  describe('GET /api/flowers/:id', () => {
    it(`responds with 'Hibiscus' when :id is 1`, async () => {
      const response = await request(app)
        .get('/api/flowers/1')
        .expect('Content-Type', /json/)
        .expect(200);
      assert.deepStrictEqual(response.body, { id: 1, name: 'Hibiscus' });
    });

    it(`responds with 'Bad request' when :id parameter contains NaN characters`, async () => {
      const response = await request(app)
        .get('/api/flowers/8asdf')
        .expect('Content-Type', /json/)
        .expect(400);
      assert.deepStrictEqual(response.body, { error: 'Bad request' });
    });

    it(`responds with 'Resource not found' when :id does not exist`, async () => {
      const response = await request(app)
        .get('/api/flowers/257')
        .expect('Content-Type', /json/)
        .expect(404);
      assert.deepStrictEqual(response.body, { error: 'Resource not found' });
    });
  });
});
