import { loadConfig } from '../server/src/config/env.js';
import { AppDatabase } from '../server/src/db/database.js';

const config = loadConfig();
const db = new AppDatabase(config.sqliteDbPath);
const applied = db.migrate();
console.log(
  applied.length > 0
    ? `Applied SQLite migrations: ${applied.join(', ')}`
    : 'Database schema is already up to date.'
);
db.close();

