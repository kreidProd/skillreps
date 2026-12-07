import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const BIN = resolve(ROOT, 'bin/batch-run.mjs');
const SAMPLE = resolve(ROOT, 'fixtures/batch-sample.json');

function runCli(args) {
  try {
    const stdout = execFileSync(process.execPath, [BIN, ...args], {
      cwd: ROOT,
      encoding: 'utf8'
    });
    return { status: 0, stdout, stderr: '' };
  } catch (err) {
    return {
      status: err.status ?? 1,
      stdout: err.stdout?.toString() ?? '',
      stderr: err.stderr?.toString() ?? ''
    };
  }
}

test('--plan reports pending and cached counts', () => {
  const dir = mkdtempSync(join(tmpdir(), 'batch-plan-'));
  try {
    const ledger = join(dir, 'state.jsonl');
    const res = runCli(['--plan', SAMPLE, '--ledger', ledger, '--json']);
    assert.equal(res.status, 0);
    const out = JSON.parse(res.stdout);
    assert.equal(out.mode, 'plan');
    assert.equal(out.items.length, 2);
    assert.equal(out.items[0].state, 'QUEUED');
    assert.match(out.summary, /2 pending · 0 cached · 2 total/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('--apply executes items and idempotent re-run skips unchanged items', () => {
  const dir = mkdtempSync(join(tmpdir(), 'batch-apply-'));
  try {
    const ledger = join(dir, 'state.jsonl');
    const first = runCli(['--apply', SAMPLE, '--ledger', ledger, '--concurrency', '2', '--json']);
    assert.equal(first.status, 0);
    const firstOut = JSON.parse(first.stdout);
    assert.equal(firstOut.items.every((i) => i.state === 'DONE'), true);
    assert.equal(existsSync(ledger), true);

    const second = runCli(['--apply', SAMPLE, '--ledger', ledger, '--json']);
    assert.equal(second.status, 0);
    const secondOut = JSON.parse(second.stdout);
    assert.equal(secondOut.items.every((i) => i.state === 'SKIPPED'), true);
    assert.match(secondOut.summary, /0\/2 done · 2 skipped · 0 blocked/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('--dry-run does not write to ledger', () => {
  const dir = mkdtempSync(join(tmpdir(), 'batch-dry-'));
  try {
    const ledger = join(dir, 'state.jsonl');
    const res = runCli(['--apply', SAMPLE, '--ledger', ledger, '--dry-run', '--json']);
    assert.equal(res.status, 0);
    const out = JSON.parse(res.stdout);
    assert.equal(out.dry_run, true);
    assert.equal(existsSync(ledger), false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('partial BLOCKED items return exit code 2', () => {
  const dir = mkdtempSync(join(tmpdir(), 'batch-blocked-'));
  try {
    const manifest = join(dir, 'manifest.json');
    const ledger = join(dir, 'state.jsonl');
    writeFileSync(
      manifest,
      JSON.stringify({
        version: 1,
        items: [
          { id: 'ok-1', payload: { a: 1 } },
          { id: 'blk-2', payload: { b: 2 }, simulate_state: 'BLOCKED', detail: 'waiting on approval' }
        ]
      })
    );
    const res = runCli(['--apply', manifest, '--ledger', ledger, '--json']);
    assert.equal(res.status, 2);
    const out = JSON.parse(res.stdout);
    assert.equal(out.items[0].state, 'DONE');
    assert.equal(out.items[1].state, 'BLOCKED');
    assert.match(out.summary, /1\/2 done · 0 skipped · 1 blocked/);
    const ledgerLines = readFileSync(ledger, 'utf8').trim().split('\n');
    assert.equal(ledgerLines.length, 2);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('invalid manifest returns exit code 3', () => {
  const dir = mkdtempSync(join(tmpdir(), 'batch-invalid-'));
  try {
    const badManifest = join(dir, 'bad.json');
    writeFileSync(badManifest, JSON.stringify({ version: 1, items: [{ id: '' }] }));
    const res = runCli(['--plan', badManifest]);
    assert.equal(res.status, 3);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
