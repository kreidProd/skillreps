#!/usr/bin/env node
// Push changed skills/<name>/SKILL.md files to Composio via its MCP server.
// Usage: node composio-sync.mjs <before-sha> <after-sha>   (env COMPOSIO_CONSUMER_KEY)
//        node composio-sync.mjs all                         (resync every skill)
//        node composio-sync.mjs --selftest
// Map file composio-skills.json: { skip: [names], skills: { name: "sk_..." } }.
// Never deletes: a removed skill stays in Composio until removed by hand.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const URL = 'https://connect.composio.dev/mcp';
const MAP_FILE = 'composio-skills.json';
const ZERO = /^0+$/;

export function changedSkills(paths) {
  const names = paths.map((p) => p.match(/^skills\/([^/]+)\/SKILL\.md$/)?.[1]).filter(Boolean);
  return [...new Set(names)];
}

export function frontmatterName(md) {
  return md.match(/^---\r?\n[\s\S]*?^name:\s*["']?([^"'\r\n]+?)["']?\s*$/m)?.[1];
}

export function extractId(text) {
  return text.match(/\bsk_[A-Za-z0-9_-]{12}\b/)?.[0];
}

// equivalent: slice(5) instead of slice(6) leaves a leading space JSON.parse ignores.
// Streamable-HTTP replies come back as plain JSON or as SSE "data:" lines.
export function parseRpc(body) {
  const data = body.split('\n').filter((l) => l.startsWith('data: ')).map((l) => l.slice(6));
  return JSON.parse(data.length ? data[data.length - 1] : body);
}

async function rpc(headers, payload) {
  const res = await fetch(URL, { method: 'POST', headers, body: JSON.stringify(payload) });
  if (!res.ok) throw new Error(`${payload.method}: HTTP ${res.status}`);
  return { res, body: await res.text() };
}

async function connect(key) {
  const headers = {
    'x-consumer-api-key': key,
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
  };
  const init = { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'skills-sync', version: '1' } };
  const { res } = await rpc(headers, { jsonrpc: '2.0', id: 1, method: 'initialize', params: init });
  const sid = res.headers.get('mcp-session-id');
  if (sid) headers['Mcp-Session-Id'] = sid;
  await rpc(headers, { jsonrpc: '2.0', method: 'notifications/initialized' });
  let id = 1;
  return async (args) => {
    const params = { name: 'COMPOSIO_MANAGE_SKILL', arguments: args };
    const { body } = await rpc(headers, { jsonrpc: '2.0', id: ++id, method: 'tools/call', params });
    const msg = parseRpc(body);
    const text = (msg.result?.content ?? []).map((c) => c.text ?? '').join('\n');
    if (msg.error || msg.result?.isError) throw new Error(msg.error?.message ?? text.slice(0, 300));
    return text;
  };
}

function diffPaths(before, after) {
  if (before === 'all') return readdirSync('skills').map((n) => `skills/${n}/SKILL.md`);
  const base = !before || ZERO.test(before) ? `${after}~1` : before;
  const out = execFileSync('git', ['diff', '--name-only', base, after, '--', 'skills/'], { encoding: 'utf8' });
  return out.split('\n').filter(Boolean);
}

async function syncOne(call, map, name) {
  const file = `skills/${name}/SKILL.md`;
  if (map.skip.includes(name)) return `skip ${name} (in skip list)`;
  if (!existsSync(file)) return `skip ${name} (deleted locally; remove from Composio by hand)`;
  const md = readFileSync(file, 'utf8');
  const title = frontmatterName(md) ?? name;
  const id = map.skills[name];
  if (id) {
    await call({ update: { id, title, skill_markdown: md } });
    return `updated ${name} ${id}`;
  }
  const newId = extractId(await call({ create: { title, skill_markdown: md } }));
  if (!newId) throw new Error(`created ${name} but no sk_ id in reply`);
  map.skills[name] = newId;
  return `created ${name} ${newId}`;
}

async function main([before, after]) {
  const key = process.env.COMPOSIO_CONSUMER_KEY;
  if (!key) throw new Error('COMPOSIO_CONSUMER_KEY not set');
  const names = changedSkills(diffPaths(before, after));
  if (!names.length) return console.log('no SKILL.md changes');
  const map = JSON.parse(readFileSync(MAP_FILE, 'utf8'));
  const call = await connect(key);
  let failed = 0;
  for (const name of names) {
    try {
      console.log(await syncOne(call, map, name));
    } catch (e) {
      failed++;
      console.error(`FAILED ${name}: ${e.message}`);
    }
  }
  writeFileSync(MAP_FILE, JSON.stringify(map, null, 2) + '\n');
  if (failed) process.exitCode = 1;
}

function selftest() {
  const eq = (a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${JSON.stringify(a)} != ${JSON.stringify(b)}`); };
  eq(changedSkills(['skills/a/SKILL.md', 'skills/a/SKILL.md', 'skills/b/references/x.md', 'skills/c/SKILL.md', 'README.md', 'x/skills/d/SKILL.md']), ['a', 'c']);
  eq(frontmatterName('---\nname: design-scientist\ndescription: x\n---\n# t'), 'design-scientist');
  eq(frontmatterName('---\nname: "quoted"\n---'), 'quoted');
  eq(frontmatterName('# no frontmatter\nname: nope'), undefined);
  eq(extractId('Created skill sk_d-qh2WUo0v2m ok'), 'sk_d-qh2WUo0v2m');
  eq(extractId('sk_short'), undefined);
  eq(extractId('sk_abcdefghijklmnop'), undefined);
  eq(extractId('xsk_abcdefghijkl'), undefined);
  eq(parseRpc('event: message\ndata: {"id":1}\n\n'), { id: 1 });
  eq(parseRpc('{"id":2}'), { id: 2 });
  eq(parseRpc('data: {"id":1}\ndata: {"id":3}'), { id: 3 });
  eq(frontmatterName('x---\nname: z'), undefined);
  console.log('selftest ok');
}

if (process.argv[2] === '--selftest') selftest();
else main(process.argv.slice(2)).catch((e) => { console.error(e.message); process.exit(1); });
