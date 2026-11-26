// Bundle-size gate: gzip size of the entry chunk and of all dist/assets/*.js.
// Budget (KB) comes from design-kit.config.json in cwd: budget.entryGzipKb / budget.totalGzipKb.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const gzKb = (buf) => zlib.gzipSync(buf, { level: 9 }).length / 1024;

function readBudget() {
  if (!fs.existsSync('design-kit.config.json')) return {};
  return JSON.parse(fs.readFileSync('design-kit.config.json', 'utf8')).budget ?? {};
}

function entryPath(html) {
  for (const [tag] of html.matchAll(/<script\b[^>]*>/g)) {
    if (!/type=["']module["']/.test(tag)) continue;
    const src = tag.match(/\bsrc=["']([^"']+)["']/);
    if (src) return path.join('dist', src[1]);
  }
  return null;
}

function line(label, kb, limit) {
  const cap = limit == null ? '' : ` (≤${limit})`;
  const status = limit == null ? '' : kb > limit ? ' OVER' : ' ok';
  return { text: `${label} ${kb.toFixed(1)} KB gz${cap}${status}`, over: status === ' OVER' };
}

function main() {
  if (!fs.existsSync('dist/index.html')) {
    console.log('run npm run build first');
    return 1;
  }
  const entry = entryPath(fs.readFileSync('dist/index.html', 'utf8'));
  if (!entry || !fs.existsSync(entry)) {
    console.log('no module entry script found in dist/index.html');
    return 1;
  }
  const dir = 'dist/assets';
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.js')) : [];
  const total = files.reduce((n, f) => n + gzKb(fs.readFileSync(path.join(dir, f))) , 0);
  const budget = readBudget();
  const rows = [
    line('entry', gzKb(fs.readFileSync(entry)), budget.entryGzipKb),
    line('total', total, budget.totalGzipKb),
  ];
  rows.forEach((r) => console.log(r.text));
  return rows.some((r) => r.over) ? 1 : 0;
}

process.exit(main());
