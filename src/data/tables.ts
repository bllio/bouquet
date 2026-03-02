// For more information, see: https://knexjs.org/guide/#typescript.

import { Knex } from 'knex'; // This line is required.

import type { Flower } from './interface.ts';

declare module 'knex/types/tables.js' {
  interface Tables {
    flowers: Flower;
  }
}
