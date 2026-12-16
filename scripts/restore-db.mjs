import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const args = process.argv.slice(2);
const getArg = (flag) => {
  const idx = args.indexOf(flag);
  return idx >= 0 ? args[idx + 1] : undefined;
};

const backupFile = getArg('--file');
const targetPath = getArg('--target') || process.env.SQLITE_DB_PATH || './data/vebzio.sqlite';

if (!backupFile) {
  console.error('Usage: node scripts/restore-db.mjs --file <backup.sqlite> [--target <dest.sqlite>]');
  process.exit(1);
}

const resolvedBackup = path.resolve(backupFile);
const resolvedTarget = path.resolve(targetPath);

if (!fs.existsSync(resolvedBackup)) {
  console.error(`Backup file not found: ${resolvedBackup}`);
  process.exit(1);
}

const checksumFile = `${resolvedBackup}.sha256`;
if (fs.existsSync(checksumFile)) {
  const expected = fs.readFileSync(checksumFile, 'utf8').trim().split(/\s+/)[0];
  const actual = crypto.createHash('sha256').update(fs.readFileSync(resolvedBackup)).digest('hex');
  if (expected !== actual) {
    console.error('Checksum mismatch! Aborting restore.');
    process.exit(1);
  }
}

fs.mkdirSync(path.dirname(resolvedTarget), { recursive: true });
fs.copyFileSync(resolvedBackup, resolvedTarget);

const db = new DatabaseSync(resolvedTarget);
const integrity = db.prepare('PRAGMA integrity_check;').get();
db.close();

if (!integrity || integrity.integrity_check !== 'ok') {
  console.error('Restored SQLite integrity check failed:', integrity);
  process.exit(1);
}

console.log(`Restored verified backup to: ${resolvedTarget}`);

