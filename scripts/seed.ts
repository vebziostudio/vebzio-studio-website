import { loadConfig } from '../server/src/config/env.js';
import { AppDatabase } from '../server/src/db/database.js';
import { UserRepository } from '../server/src/repositories/userRepository.js';
import { hashPassword } from '../server/src/utils/crypto.js';

async function main() {
  const config = loadConfig();
  const email = process.env.ADMIN_SEED_EMAIL?.trim();
  const password = process.env.ADMIN_SEED_PASSWORD?.trim();

  if (!email || !password) {
    console.log('Skipping admin seed: set ADMIN_SEED_EMAIL and ADMIN_SEED_PASSWORD to create an admin account.');
    return;
  }

  const db = new AppDatabase(config.sqliteDbPath);
  db.migrate();
  const users = new UserRepository(db.db);
  const existing = users.findByEmail(email);

  if (existing) {
    console.log(`Admin account already exists for ${email} (role: ${existing.role}).`);
  } else {
    const passwordHash = await hashPassword(password);
    users.create({
      email,
      fullName: 'Vebzio Studio Admin',
      passwordHash,
      role: 'ADMIN'
    });
    console.log(`Seeded ADMIN user: ${email}`);
  }
  db.close();
}

void main();

