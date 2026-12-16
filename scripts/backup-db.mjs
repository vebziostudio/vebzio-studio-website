import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const sourcePath = path.resolve(process.env.SQLITE_DB_PATH || './data/vebzio.sqlite');
const backupDir = path.resolve('./backups');

if (!fs.existsSync(sourcePath)) {
  console.error(`Source database not found at: ${sourcePath}`);
  process.exit(1);
}

fs.mkdirSync(backupDir, { recursive: true });
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const destPath = path.join(backupDir, `vebzio-${stamp}.sqlite`);

// Flush WAL cleanly before consistent file copy
const db = new DatabaseSync(sourcePath);
db.exec('PRAGMA wal_checkpoint(TRUNCATE);');
db.close();

fs.copyFileSync(sourcePath, destPath);
const hash = crypto.createHash('sha256').update(fs.readFileSync(destPath)).digest('hex');
fs.writeFileSync(`${destPath}.sha256`, `${hash}  ${path.basename(destPath)}\n`, 'utf8');

console.log(`Backup created: ${destPath}`);
console.log(`SHA-256: ${hash}`);

