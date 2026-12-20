#!/usr/bin/env node
/**
 * One-time migration script for Poseidon.
 * Reads local data/ (brain.json, settings.json, usage.json, media.json, and all per-ID
 * data/conversations/<id>/messages.json folders) and pushes them to either:
 *   1. PostgreSQL (when --pg is passed or DATABASE_URL is set without --target)
 *   2. A hosted Poseidon instance via POST /api/cloud/sync (when --target <URL> is passed)
 *
 * Usage:
 *   DATABASE_URL=postgres://... node scripts/migrate_to_cloud.js --pg
 *   node scripts/migrate_to_cloud.js --target https://poseidon-sanctum.onrender.com
 */
'use strict';

const fs = require('fs');
const path = require('path');
const db = require('../db');

const DATA_DIR = process.env.POSEIDON_DATA_DIR || path.join(__dirname, '..', 'data');
const CONVOS_DIR = path.join(DATA_DIR, 'conversations');

function loadJson(file, fallback = null) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; }
}

function collectConversations() {
  const convos = [];
  if (!fs.existsSync(CONVOS_DIR)) return convos;
  const index = loadJson(path.join(CONVOS_DIR, 'index.json'), []);
  const metaMap = new Map(index.map(i => [i.id, i]));

  for (const entry of fs.readdirSync(CONVOS_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const id = entry.name;
    const msgFile = path.join(CONVOS_DIR, id, 'messages.json');
    if (!fs.existsSync(msgFile)) continue;
    const messages = loadJson(msgFile, []);
    const meta = metaMap.get(id) || loadJson(path.join(CONVOS_DIR, id, 'metadata.json'), {});
    convos.push({
      id,
      title: meta.title || id,
      createdAt: meta.createdAt || null,
      messages: Array.isArray(messages) ? messages : [],
    });
  }
  return convos;
}

async function migrateToPostgres() {
  if (!process.env.DATABASE_URL) {
    console.error('Error: DATABASE_URL is not set.');
    process.exit(1);
  }
  await db.init();
  const brain = loadJson(path.join(DATA_DIR, 'brain.json'));
  const settings = loadJson(path.join(DATA_DIR, 'settings.json'));
  const usage = loadJson(path.join(DATA_DIR, 'usage.json'));
  const media = loadJson(path.join(DATA_DIR, 'media.json'));
  const convosIndex = loadJson(path.join(CONVOS_DIR, 'index.json'), []);
  const convos = collectConversations();

  if (brain) { await db.set('brain', brain); console.log('Migrated brain.json'); }
  if (settings) { await db.set('settings', settings); console.log('Migrated settings.json'); }
  if (usage) { await db.set('usage', usage); console.log('Migrated usage.json'); }
  if (media) { await db.set('media', media); console.log('Migrated media.json'); }
  if (convosIndex.length) { await db.set('convos_index', convosIndex); console.log(`Migrated convos_index (${convosIndex.length})`); }

  for (const c of convos) {
    await db.set(`convo:${c.id}`, c.messages);
    console.log(`Migrated conversation "${c.id}" (${c.messages.length} messages)`);
  }
  console.log('Postgres migration complete.');
  process.exit(0);
}

async function migrateToHttp(targetUrl) {
  const base = targetUrl.replace(/\/+$/, '');
  const brain = loadJson(path.join(DATA_DIR, 'brain.json'), {});
  const convos = collectConversations();
  const mainConvo = convos.find(c => c.id === 'main')?.messages || [];

  console.log(`Pushing brain + ${convos.length} conversations to ${base}/api/cloud/sync ...`);
  const res = await fetch(`${base}/api/cloud/sync`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ brain, conversations: convos, convo: mainConvo }),
  });
  const text = await res.text();
  if (!res.ok) {
    console.error(`HTTP ${res.status}: ${text.slice(0, 300)}`);
    process.exit(1);
  }
  console.log('HTTP cloud sync migration complete:', text.slice(0, 200));
}

(async () => {
  const args = process.argv.slice(2);
  const targetIdx = args.indexOf('--target');
  if (targetIdx !== -1 && args[targetIdx + 1]) {
    await migrateToHttp(args[targetIdx + 1]);
  } else if (args.includes('--pg') || process.env.DATABASE_URL) {
    await migrateToPostgres();
  } else {
    console.log('Usage:\n  DATABASE_URL=postgres://... node scripts/migrate_to_cloud.js --pg\n  node scripts/migrate_to_cloud.js --target https://your-host');
    process.exit(1);
  }
})();
