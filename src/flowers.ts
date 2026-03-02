import express, { Router } from 'express';

import { db } from './data/database.ts';
import { type Flower } from './data/interface.ts';
import { FlowerIdSchema } from './data/schema.ts';

const router: Router = express.Router();

router.get('/', (request, response) => {
  const results = db.prepare<[], Flower>('SELECT * FROM flowers').all();
  response.status(200).json(results);
});

router.get('/:id', (request, response) => {
  const id = Number(request.params['id']);
  const validated = FlowerIdSchema.safeParse(id);
  if (validated.success) {
    const result = db
      .prepare<number, Flower>('SELECT * FROM flowers WHERE id = ?')
      .get(validated.data);
    if (result) {
      response.status(200).json(result);
    } else {
      response.status(404).json({ error: 'Resource not found' });
    }
  } else {
    response.status(400).json({ error: 'Bad request' });
  }
});

export default router;
