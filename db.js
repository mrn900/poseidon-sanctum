// Optional PostgreSQL persistence layer for Poseidon (Neon / Supabase / Render Postgres)
// Activated automatically when DATABASE_URL is set. Falls back gracefully to local disk.
'use strict';

let pool = null;
let enabled = false;
const writeQueues = new Map();

function getPool() {
  if (pool) return pool;
  const connStr = process.env.DATABASE_URL;
  if (!connStr) return null;
  try {
    const { Pool } = require('pg');
    const useSsl = !/localhost|127\.0\.0\.1/.test(connStr) && process.env.PGSSLMODE !== 'disable';
    pool = new Pool({
      connectionString: connStr,
      ssl: useSsl ? { rejectUnauthorized: false } : false,
      max: 5,
      idleTimeoutMillis: 30000,
    });
    pool.on('error', (err) => console.error('[db] Pool error:', err.message));
    enabled = true;
    return pool;
  } catch (e) {
    console.warn('[db] pg module not available, using local disk storage:', e.message);
    return null;
  }
}

async function init() {
  const p = getPool();
  if (!p) return false;
  await p.query(`
    CREATE TABLE IF NOT EXISTS poseidon_kv (
      key TEXT PRIMARY KEY,
      value JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
  console.log('[db] PostgreSQL persistence initialized.');
  return true;
}

async function get(key) {
  const p = getPool();
  if (!p) return null;
  const res = await p.query('SELECT value FROM poseidon_kv WHERE key = $1', [key]);
  return res.rows.length ? res.rows[0].value : null;
}

async function getAllByPrefix(prefix) {
  const p = getPool();
  if (!p) return [];
  const res = await p.query('SELECT key, value FROM poseidon_kv WHERE key LIKE $1', [prefix + '%']);
  return res.rows;
}

// Serialized per-key upsert to avoid write races across devices
function set(key, value) {
  const p = getPool();
  if (!p) return Promise.resolve(false);
  const prev = writeQueues.get(key) || Promise.resolve();
  const next = prev
    .catch(() => {})
    .then(async () => {
      await p.query(
        `INSERT INTO poseidon_kv (key, value, updated_at)
         VALUES ($1, $2::jsonb, NOW())
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
        [key, JSON.stringify(value).replace(/\\u0000/g, '')]
      );
      return true;
    })
    .catch((err) => {
      console.error(`[db] Failed to persist key "${key}":`, err.message);
      return false;
    });
  writeQueues.set(key, next);
  return next;
}

function isEnabled() {
  return enabled || !!process.env.DATABASE_URL;
}

module.exports = { init, get, getAllByPrefix, set, isEnabled };
