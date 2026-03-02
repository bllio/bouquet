import { fileURLToPath } from 'node:url';
import path from 'node:path';
import type { Knex } from 'knex';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const migrationsPath = path.join(__dirname, './migrations/');
const seedsPath = path.join(__dirname, './seeds/');

const config: { [key: string]: Knex.Config } = {
  development: {
    client: 'better-sqlite3',
    connection: {
      filename: path.join(__dirname, './bouquet.dev.sqlite3'),
    },
    useNullAsDefault: true,
    migrations: {
      tableName: 'knex_migrations',
      extension: 'ts',
      directory: migrationsPath,
    },
    seeds: {
      extension: 'ts',
      directory: seedsPath,
    },
  },
  testing: {
    client: 'better-sqlite3',
    connection: {
      filename: path.join(__dirname, './bouquet.test.sqlite3'),
    },
    useNullAsDefault: true,
    migrations: {
      tableName: 'knex_migrations',
      extension: 'ts',
      directory: migrationsPath,
    },
    seeds: {
      extension: 'ts',
      directory: seedsPath,
    },
  },
};

export default config;
