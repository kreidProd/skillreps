#!/usr/bin/env node
import { appendFileSync, mkdirSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const LABELS_PATH = resolve(SCRIPT_DIR, '../labels.json');

function parseArgs(argv) {
  const opts = { plan: false, apply: false, dryRun: false, json: false, manifest: null };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--plan') opts.plan = true;
    else if (arg === '--apply') opts.apply = true;
    else if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--json') opts.json = true;
    else if (arg === '--manifest' && argv[i + 1]) opts.manifest = argv[++i];
  }
  if (!opts.plan && !opts.apply && !opts.dryRun) opts.plan = true;
  return opts;
}

function loadLabels() {
  return JSON.parse(readFileSync(LABELS_PATH, 'utf8'));
}

function loadManifest(manifestPath, dryRun) {
  if (manifestPath) return JSON.parse(readFileSync(resolve(manifestPath), 'utf8'));
  if (!dryRun) throw new Error('Missing --manifest <path>');
  return {
    preset: 'reel-9x16',
    outDir: 'out/cuts',
    clips: [
      { id: 'clip-01', input: 'raw/intro.mp4', start: '00:00:02', duration: 6 },
      { id: 'clip-02', input: 'raw/demo.mp4', start: '00:00:15', duration: 10 },
    ],
  };
}

function buildFfmpegArgs(clip, preset, outFile) {
  const vf = `scale=${preset.width}:${preset.height}:force_original_aspect_ratio=decrease,pad=${preset.width}:${preset.height}:(ow-iw)/2:(oh-ih)/2`;
  return [
    '-y',
    '-ss', String(clip.start),
    '-t', String(clip.duration),
    '-i', clip.input,
    '-vf', vf,
    '-r', String(preset.fps),
    '-c:v', preset.vcodec,
    '-crf', String(preset.crf),
    '-c:a', preset.acodec,
    outFile,
  ];
}

function planCuts(manifest, labels) {
  const presetName = manifest.preset || 'reel-9x16';
  const preset = labels.presets[presetName];
  if (!preset) throw new Error(`Unknown preset: ${presetName}`);
  const outDir = manifest.outDir || labels.outputs.cut_dir;
  return (manifest.clips || []).map((clip) => {
    const outFile = join(outDir, `${clip.id}.mp4`);
    return {
      id: clip.id,
      preset: presetName,
      input: clip.input,
      output: outFile,
      args: buildFfmpegArgs(clip, preset, outFile),
    };
  });
}

function executePlan(jobs, opts, labels) {
  if (opts.plan || opts.dryRun) {
    return jobs.map((j) => ({ id: j.id, status: 'planned', output: j.output, cmd: `ffmpeg ${j.args.join(' ')}` }));
  }
  const ledgerPath = resolve(labels.outputs.state_ledger);
  mkdirSync(dirname(ledgerPath), { recursive: true });
  return jobs.map((job) => {
    mkdirSync(dirname(resolve(job.output)), { recursive: true });
    const res = spawnSync('ffmpeg', job.args, { encoding: 'utf8' });
    const status = res.status === 0 ? 'rendered' : 'failed';
    const entry = { ts: new Date().toISOString(), id: job.id, status, output: job.output };
    appendFileSync(ledgerPath, `${JSON.stringify(entry)}\n`);
    return entry;
  });
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const labels = loadLabels();
  const manifest = loadManifest(opts.manifest, opts.dryRun);
  const jobs = planCuts(manifest, labels);
  const results = executePlan(jobs, opts, labels);
  const payload = { ok: results.every((r) => r.status !== 'failed'), mode: opts.apply ? 'apply' : opts.dryRun ? 'dry-run' : 'plan', count: results.length, results };
  if (opts.json) console.log(JSON.stringify(payload, null, 2));
  else results.forEach((r) => console.log(`[${r.status}] ${r.id} -> ${r.output}`));
  if (!payload.ok) process.exitCode = 1;
}

main();
