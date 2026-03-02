// Program main entry point.

import { app } from './app.ts';

const PORT = 3000;
const SERVER_URL = `http://localhost:${PORT}/`;

app.listen(PORT, () => {
  console.log(`Bouquet is running at ${SERVER_URL}`);
});
