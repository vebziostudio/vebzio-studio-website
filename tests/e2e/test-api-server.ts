import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createAppServer } from '../../server/src/app.js';
import { loadConfig } from '../../server/src/config/env.js';
import { UserRepository } from '../../server/src/repositories/userRepository.js';
import { hashPassword } from '../../server/src/utils/crypto.js';

async function start() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vebzio-e2e-'));
  const dbPath = path.join(tmpDir, 'e2e.sqlite');
  const config = loadConfig({
    ...process.env,
    NODE_ENV: 'test',
    PORT: '3001',
    SQLITE_DB_PATH: dbPath,
    RATE_LIMIT_MAX_PUBLIC: '500',
    RATE_LIMIT_MAX_AUTH: '200'
  });

  const bundle = createAppServer(config);
  const users = new UserRepository(bundle.db.db);
  const adminPass = await hashPassword('E2EAdmin#2026');
  users.create({
    email: 'e2e-admin@vebziostudio.me',
    fullName: 'E2E Studio Admin',
    passwordHash: adminPass,
    role: 'ADMIN'
  });

  await new Promise<void>((resolve) => bundle.server.listen(3001, '127.0.0.1', resolve));
  console.log('E2E test API listening on 3001');

  const cleanup = async () => {
    await bundle.close();
    fs.rmSync(tmpDir, { recursive: true, force: true });
    process.exit(0);
  };
  process.on('SIGINT', () => void cleanup());
  process.on('SIGTERM', () => void cleanup());
}

void start();

