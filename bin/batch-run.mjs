#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { appendFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = resolve(__dirname, '..');

function loadLabels() {
  const labelsPath = resolve(ROOT_DIR, 'labels.json');
  const raw = readFileSync(labelsPath, 'utf8');
  return JSON.parse(raw);
}

function parseArgs(argv) {
  const opts = {
    mode: null,
    manifestPath: null,
    ledgerPath: 'state.jsonl',
    concurrency: 4,
    dryRun: false,
    json: false
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--plan' || arg === '--apply') {
      opts.mode = arg.slice(2);
      opts.manifestPath = argv[++i] ?? null;
    } else if (arg === '--ledger') {
      opts.ledgerPath = argv[++i] ?? opts.ledgerPath;
    } else if (arg === '--concurrency') {
      opts.concurrency = Number(argv[++i] ?? 4);
    } else if (arg === '--dry-run') {
      opts.dryRun = true;
    } else if (arg === '--json') {
      opts.json = true;
    }
  }
  return opts;
}

function validateArgs(opts) {
  if (!opts.mode || !opts.manifestPath) {
    return 'Missing required --plan <manifest.json> or --apply <manifest.json>';
  }
  if (!Number.isInteger(opts.concurrency) || opts.concurrency < 1) {
    return 'Invalid --concurrency value';
  }
  return null;
}

function loadManifest(manifestPath) {
  const absPath = resolve(process.cwd(), manifestPath);
  if (!existsSync(absPath)) {
    throw new Error(`Manifest not found: ${manifestPath}`);
  }
  const data = JSON.parse(readFileSync(absPath, 'utf8'));
  if (!data || !Array.isArray(data.items)) {
    throw new Error('Manifest must be an object with an items array');
  }
  for (const item of data.items) {
    if (!item || typeof item.id !== 'string' || !item.id.trim() || item.payload === undefined) {
      throw new Error('Each manifest item must have a non-empty string id and a payload');
    }
  }
  return data;
}

function hashPayload(payload) {
  const canonical = JSON.stringify(payload);
  return createHash('sha256').update(canonical).digest('hex');
}

function loadLedger(ledgerPath) {
  const absPath = resolve(process.cwd(), ledgerPath);
  const doneMap = new Map();
  if (!existsSync(absPath)) {
    return doneMap;
  }
  const lines = readFileSync(absPath, 'utf8').split('\n').filter(Boolean);
  for (const line of lines) {
    const entry = JSON.parse(line);
    if (entry.state === 'DONE' && entry.id && entry.input_hash) {
      doneMap.set(entry.id, entry.input_hash);
    }
  }
  return doneMap;
}

function appendLedger(ledgerPath, entry) {
  const absPath = resolve(process.cwd(), ledgerPath);
  mkdirSync(dirname(absPath), { recursive: true });
  appendFileSync(absPath, `${JSON.stringify(entry)}\n`, 'utf8');
}

function assertValidState(labels, state) {
  if (!labels.states || !labels.states[state]) {
    throw new Error(`Invalid state code: ${state}`);
  }
}

function formatTemplate(template, vars) {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => String(vars[key] ?? ''));
}

function checkMissingAuth(items) {
  for (const item of items) {
    if (!Array.isArray(item.requires_env)) continue;
    for (const envName of item.requires_env) {
      if (!process.env[envName]) {
        return envName;
      }
    }
  }
  return null;
}

function runPlan(manifest, doneMap, labels) {
  const results = manifest.items.map((item) => {
    const input_hash = hashPayload(item.payload);
    const cached = doneMap.get(item.id) === input_hash;
    const state = cached ? 'SKIPPED' : 'QUEUED';
    assertValidState(labels, state);
    const detail = cached ? 'cached' : 'pending';
    return { id: item.id, state, input_hash, detail };
  });
  const skipped = results.filter((r) => r.state === 'SKIPPED').length;
  const pending = results.length - skipped;
  const summary = formatTemplate(labels.outputs.plan_summary, {
    pending,
    skipped,
    total: results.length
  });
  return { results, summary, exitCode: 0 };
}

async function executeItem(item, doneMap, labels, opts) {
  const input_hash = hashPayload(item.payload);
  if (doneMap.get(item.id) === input_hash) {
    assertValidState(labels, 'SKIPPED');
    return { id: item.id, state: 'SKIPPED', input_hash, detail: 'unchanged' };
  }
  const targetState = item.simulate_state ?? 'DONE';
  assertValidState(labels, targetState);
  const detail = item.detail ?? (opts.dryRun ? `dry-run:${targetState}` : labels.states[targetState].text);
  const record = { id: item.id, state: targetState, input_hash, detail, ts: new Date().toISOString() };
  if (!opts.dryRun) {
    appendLedger(opts.ledgerPath, record);
  }
  return record;
}

async function runWithConcurrency(items, concurrency, worker) {
  const results = new Array(items.length);
  let nextIndex = 0;
  async function runWorker() {
    while (nextIndex < items.length) {
      const idx = nextIndex;
      nextIndex += 1;
      results[idx] = await worker(items[idx]);
    }
  }
  const poolSize = Math.min(concurrency, Math.max(1, items.length));
  await Promise.all(Array.from({ length: poolSize }, () => runWorker()));
  return results;
}

async function runApply(manifest, doneMap, labels, opts) {
  const start = Date.now();
  const results = await runWithConcurrency(manifest.items, opts.concurrency, (item) =>
    executeItem(item, doneMap, labels, opts)
  );
  const ms = Date.now() - start;
  const done = results.filter((r) => r.state === 'DONE').length;
  const skipped = results.filter((r) => r.state === 'SKIPPED').length;
  const blocked = results.filter((r) => r.state === 'BLOCKED' || r.state === 'FAILED').length;
  const summary = formatTemplate(labels.outputs.batch_summary, {
    done,
    total: results.length,
    skipped,
    blocked,
    ms
  });
  const exitCode = blocked > 0 ? 2 : 0;
  return { results, summary, exitCode };
}

function renderOutput(outcome, labels, opts) {
  if (opts.json) {
    console.log(JSON.stringify({ mode: opts.mode, dry_run: opts.dryRun, summary: outcome.summary, items: outcome.results }));
    return;
  }
  for (const item of outcome.results) {
    console.log(formatTemplate(labels.outputs.item_line, item));
  }
  console.log(outcome.summary);
}

async function main() {
  const labels = loadLabels();
  const opts = parseArgs(process.argv.slice(2));
  const argError = validateArgs(opts);
  if (argError) {
    console.error(argError);
    process.exit(3);
  }
  let manifest;
  try {
    manifest = loadManifest(opts.manifestPath);
  } catch (err) {
    console.error(err.message);
    process.exit(3);
  }
  const missingEnv = checkMissingAuth(manifest.items);
  if (missingEnv) {
    console.error(`Missing required auth env: ${missingEnv}`);
    process.exit(4);
  }
  const doneMap = loadLedger(opts.ledgerPath);
  const outcome = opts.mode === 'plan'
    ? runPlan(manifest, doneMap, labels)
    : await runApply(manifest, doneMap, labels, opts);
  renderOutput(outcome, labels, opts);
  process.exit(outcome.exitCode);
}

main();
