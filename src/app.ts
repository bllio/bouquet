import express, {
  type Express,
  type Request,
  type Response,
  type NextFunction,
} from 'express';

import flowersRouter from './flowers.ts';

const app: Express = express();

app.get('/', (request, response) => {
  response.status(200).send('OK');
});

app.use('/api/flowers/', flowersRouter);

app.use(
  (err: Error, request: Request, response: Response, next: NextFunction) => {
    if (response.headersSent) {
      return next(err);
    }
    if (err instanceof Error) {
      response.status(500).json({ error: err.message });
    }
  },
);

app.use((request: Request, response: Response, next: NextFunction) => {
  response.status(404).json({ error: 'Resource not found' });
});

export { app };
