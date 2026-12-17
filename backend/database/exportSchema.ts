// Regenerates backend/database/schema.sql from the live schema (db.ts + the feature-module DDL in moduleSchemas.ts).
// Usage: npm run db:schema
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'staydesk-schema-'));
process.env.DB_PATH = path.join(scratch, 'schema.db');
process.env.NODE_ENV = 'test';
process.env.SEED_DEMO_DATA = 'false';
process.env.JWT_SECRET ??= 'schema-export-only-secret-not-used-at-runtime';

const { db, initDb } = await import('./db.ts');
initDb();

const rows = db
  .prepare("SELECT type, sql FROM sqlite_master WHERE sql IS NOT NULL AND name NOT LIKE 'sqlite_%' ORDER BY CASE type WHEN 'table' THEN 0 WHEN 'index' THEN 1 ELSE 2 END, name")
  .all() as { type: string; sql: string }[];

const header = [
  '-- StayDesk database schema (SQLite). GENERATED FILE - do not edit by hand.',
  '-- Source of truth: backend/database/db.ts and backend/database/moduleSchemas.ts.',
  '-- Regenerate with: npm run db:schema',
  '',
].join('\n');

const target = path.join(path.dirname(fileURLToPath(import.meta.url)), 'schema.sql');
fs.writeFileSync(target, `${header}\n${rows.map((row) => `${row.sql};`).join('\n\n')}\n`);

db.close();
fs.rmSync(scratch, { recursive: true, force: true });
console.log(`Wrote ${rows.length} schema objects to ${path.relative(process.cwd(), target)}`);
