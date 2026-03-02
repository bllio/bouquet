import BetterSqlite3 from 'better-sqlite3';

function infix() {
  switch (process.env.NODE_ENV) {
    case 'production':
      return '';
    case 'testing':
      return '.test';
    case 'development':
    default:
      return '.dev';
  }
}

// Type workaround is based on: https://github.com/DefinitelyTyped/DefinitelyTyped/issues/52163#issuecomment-814341814.
export const db: BetterSqlite3.Database = new BetterSqlite3(
  `./src/data/bouquet${infix()}.sqlite3`,
);
