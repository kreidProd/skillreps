#!/usr/bin/env node
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const LABELS_PATH = resolve(SCRIPT_DIR, '../labels.json');
const TX_WAIVER_RE = /\b(waive|rebate|absorb|no\s+deductible|deductible\s+covered)\b/i;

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
    accountId: '973-747-4674',
    preset: 'roofing-search',
    state: 'TX',
    campaigns: [
      {
        id: 'cmp-01',
        name: 'TX-Roof-Replacement',
        biddingStrategy: 'MAXIMIZE_CLICKS',
        negativeKeywordsCount: 8,
        ads: [{ id: 'ad-01', headlines: ['Roof Replacement'], descriptions: ['We waive your deductible'], pins: ['H2'] }],
      },
    ],
  };
}

function checkCampaign(campaign, state, preset) {
  const findings = [];
  if (campaign.biddingStrategy === 'MAXIMIZE_CLICKS') {
    findings.push({ rule: 'maximize_clicks_guard', severity: 'error', campaign: campaign.id, detail: 'MAXIMIZE_CLICKS disallowed' });
  }
  const minNeg = preset.min_negative_keywords || 15;
  if ((campaign.negativeKeywordsCount || 0) < minNeg) {
    findings.push({ rule: 'negative_keyword_check', severity: 'warn', campaign: campaign.id, detail: `Only ${campaign.negativeKeywordsCount || 0} negatives (< ${minNeg})` });
  }
  for (const ad of campaign.ads || []) {
    const text = [...(ad.headlines || []), ...(ad.descriptions || [])].join(' ');
    if (state === 'TX' && preset.texas_25pct_guard && TX_WAIVER_RE.test(text)) {
      findings.push({ rule: 'texas_25pct_guard', severity: 'error', campaign: campaign.id, ad: ad.id, detail: 'TX deductible waiver/rebate language' });
    }
    if (preset.rsa_h1_pin_only && (ad.pins || []).some((p) => p !== 'H1')) {
      findings.push({ rule: 'rsa_h1_pin_only', severity: 'error', campaign: campaign.id, ad: ad.id, detail: 'RSA pin outside H1' });
    }
  }
  return findings;
}

function runAudit(manifest, labels) {
  const preset = labels.presets[manifest.preset || 'roofing-search'];
  if (!preset) throw new Error(`Unknown preset: ${manifest.preset}`);
  const findings = (manifest.campaigns || []).flatMap((c) => checkCampaign(c, manifest.state, preset));
  const errors = findings.filter((f) => f.severity === 'error').length;
  return {
    accountId: manifest.accountId,
    status: errors > 0 ? 'blocked' : 'audited',
    errors,
    warnings: findings.length - errors,
    findings,
  };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const labels = loadLabels();
  const manifest = loadManifest(opts.manifest, opts.dryRun);
  const report = runAudit(manifest, labels);
  if (opts.apply) {
    const reportPath = resolve(labels.outputs.audit_report);
    const ledgerPath = resolve(labels.outputs.state_ledger);
    mkdirSync(dirname(reportPath), { recursive: true });
    writeFileSync(reportPath, JSON.stringify(report, null, 2));
    appendFileSync(ledgerPath, `${JSON.stringify({ ts: new Date().toISOString(), accountId: report.accountId, status: report.status, errors: report.errors })}\n`);
  }
  const payload = { ok: report.errors === 0, mode: opts.apply ? 'apply' : opts.dryRun ? 'dry-run' : 'plan', ...report };
  if (opts.json) console.log(JSON.stringify(payload, null, 2));
  else console.log(`[${report.status}] ${report.accountId}: ${report.errors} errors, ${report.warnings} warnings`);
  if (!payload.ok && opts.apply) process.exitCode = 1;
}

main();
