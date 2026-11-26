#!/usr/bin/env node
// Design-kit allowlist tool. Plain node, stdlib only.  Usage:
//   node e2e/design-kit/allowlist.mjs update | bootstrap | adopt <rule> | shrink-check <ref> | record | selftest
//
// design-allowlist.json (repo root): flat object { "<rule> <suffix>": count }, sorted by key.
// Observations: each test writes test-results/dsk/<suffix>.<group>.json with shape
//   { "suffix": "home-light", "group": "page" | "states" | "global", "counts": { "<rule>": n } }
// History: design-history.jsonl (repo root), one JSON line per `record`.
import { readFileSync, writeFileSync, appendFileSync, existsSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'

const here = dirname(fileURLToPath(import.meta.url))
const MINUS = '−'

// ---------- pure ----------
const owns = (rule, owned) => owned.includes(rule) || (owned.includes('axe/') && rule.startsWith('axe/'))
const ruleOf = (key) => key.slice(0, key.lastIndexOf(' '))
const suffixOf = (key) => key.slice(key.lastIndexOf(' ') + 1)
const groupOfRule = (rules) => (rule) => Object.keys(rules).find((g) => owns(rule, rules[g]))
const sorted = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)))

// obsFiles: [{suffix, group, counts}] -> {counts: {"rule suffix": n}, present: Set("suffix group")}
export function observe(obsFiles) {
  const counts = {}
  const present = new Set()
  for (const f of obsFiles) {
    present.add(`${f.suffix} ${f.group}`)
    for (const [rule, n] of Object.entries(f.counts)) counts[`${rule} ${f.suffix}`] = n
  }
  return { counts, present }
}

// min(old, observed); a key is only touched if its (suffix, group) file exists; zeros dropped; never adds.
export function update(allow, obs, groupOf) {
  const out = {}
  for (const [key, old] of Object.entries(allow)) {
    const seen = obs.present.has(`${suffixOf(key)} ${groupOf(ruleOf(key))}`)
    const n = seen ? Math.min(old, obs.counts[key] ?? 0) : old
    if (n > 0) out[key] = n
  }
  return sorted(out)
}

export function adopt(allow, obs, rule) {
  const out = { ...allow }
  for (const [key, n] of Object.entries(obs.counts)) if (ruleOf(key) === rule && n > 0) out[key] = n
  return sorted(out)
}

export function shrinkCheck(base, head, baseRules) {
  if (!base) return []
  if (!head) return ['design-allowlist.json: deleted']
  const bad = []
  for (const [key, n] of Object.entries(head)) {
    if (!owns(ruleOf(key), baseRules)) continue
    if (!(key in base)) bad.push(`${key}: added (${n})`)
    else if (n > base[key]) bad.push(`${key}: raised ${base[key]} -> ${n}`)
  }
  return bad
}

export function summarize(obsFiles) {
  const byRule = {}
  for (const f of obsFiles) for (const [r, n] of Object.entries(f.counts)) if (n > 0) byRule[r] = (byRule[r] || 0) + n
  return { total: Object.values(byRule).reduce((a, b) => a + b, 0), byRule: sorted(byRule) }
}

export function newRulesOf(prev, cur) {
  if (!prev || prev.kitVersion === cur.kitVersion) return []
  return Object.keys(cur.byRule).filter((r) => !(r in prev.byRule))
}

const fmt = (d) => (d === 0 ? '0' : d > 0 ? `+${d}` : `${MINUS}${-d}`)
const sumExcl = (byRule, skip) => Object.entries(byRule).reduce((a, [r, n]) => a + (skip.has(r) ? 0 : n), 0)

// prev: previous history line or null; cur: {total, byRule, newRules}
export function delta(prev, cur) {
  const skip = new Set(cur.newRules)
  const curTotal = sumExcl(cur.byRule, skip)
  if (!prev) return `Design issues: ${curTotal} (first run)`
  const prevTotal = sumExcl(prev.byRule, skip)
  const lines = [`Design issues: ${prevTotal} → ${curTotal} (${fmt(curTotal - prevTotal)})`]
  const rules = new Set([...Object.keys(prev.byRule), ...Object.keys(cur.byRule)])
  for (const r of [...rules].sort()) {
    if (skip.has(r)) continue
    const a = prev.byRule[r] ?? 0
    const b = cur.byRule[r] ?? 0
    if (a !== b) lines.push(`  ${r} ${a} → ${b} (${fmt(b - a)})`)
  }
  return lines.join('\n')
}

// ---------- io ----------
const git = (args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] })
const root = () => {
  try { return git(['rev-parse', '--show-toplevel']).trim() } catch { return process.cwd() }
}
const readJson = (p) => (existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : null)
const writeAllow = (p, o) => writeFileSync(p, JSON.stringify(sorted(o), null, 2) + '\n')
const rulesJson = () => JSON.parse(readFileSync(join(here, 'rules.json'), 'utf8'))
const kitVersion = () => readFileSync(join(here, 'VERSION'), 'utf8').split('\n')[0].trim()

function readObsFiles(r) {
  const dir = join(r, 'test-results', 'dsk')
  if (!existsSync(dir)) return []
  return readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')))
}

function gitShow(ref, path) {
  try { return git(['show', `${ref}:${path}`]) } catch { return null }
}

function record(r, obsFiles) {
  const { total, byRule } = summarize(obsFiles)
  const file = join(r, 'design-history.jsonl')
  const lines = existsSync(file) ? readFileSync(file, 'utf8').split('\n').filter(Boolean) : []
  const prev = lines.length ? JSON.parse(lines[lines.length - 1]) : null
  let sha = 'unknown'
  try { sha = git(['rev-parse', '--short', 'HEAD']).trim() } catch { /* not a repo */ }
  const cur = { date: new Date().toISOString(), sha, kitVersion: kitVersion(), total, byRule }
  cur.newRules = newRulesOf(prev, cur)
  appendFileSync(file, JSON.stringify(cur) + '\n')
  const text = delta(prev, cur)
  console.log(text)
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, text + '\n')
}

function cmdShrink(ref) {
  const baseRaw = gitShow(ref, 'design-allowlist.json')
  const rulesRaw = gitShow(ref, 'e2e/design-kit/rules.json')
  const headFile = join(root(), 'design-allowlist.json')
  const baseRules = Object.values(JSON.parse(rulesRaw ?? '{}')).flat()
  const bad = shrinkCheck(baseRaw && JSON.parse(baseRaw), readJson(headFile), baseRules)
  bad.forEach((l) => console.log(l))
  return bad.length ? 1 : 0
}

function main(cmd, arg) {
  const r = root()
  const file = join(r, 'design-allowlist.json')
  const files = () => readObsFiles(r)
  if (cmd === 'shrink-check') return cmdShrink(arg)
  if (cmd === 'record') return record(r, files()), 0
  if (cmd === 'bootstrap') {
    if (existsSync(file)) return console.error('allowlist exists; use update'), 1
    writeAllow(file, Object.fromEntries(Object.entries(observe(files()).counts).filter(([, n]) => n > 0)))
    return 0
  }
  if (cmd === 'adopt' && arg) return writeAllow(file, adopt(readJson(file) ?? {}, observe(files()), arg)), 0
  if (cmd === 'update') {
    const obsFiles = files()
    writeAllow(file, update(readJson(file) ?? {}, observe(obsFiles), groupOfRule(rulesJson())))
    return record(r, obsFiles), 0
  }
  console.error('usage: allowlist.mjs update | bootstrap | adopt <rule> | shrink-check <ref> | record | selftest')
  return 2
}

// ---------- selftest ----------
function selftest() {
  const groupOf = groupOfRule({ page: ['spacing', 'axe/'], states: ['skeleton'], global: [] })
  const obs = observe([{ suffix: 'a', group: 'page', counts: { spacing: 3, radius: 9 } }])
  assert.deepEqual(update({ 'spacing a': 5, 'spacing b': 4, 'skeleton a': 2, 'axe/x a': 1 }, obs, groupOf),
    { 'skeleton a': 2, 'spacing a': 3, 'spacing b': 4 }) // min, untouched missing suffix/group, zero dropped, no add of radius
  assert.deepEqual(update({ 'spacing a': 2 }, obs, groupOf), { 'spacing a': 2 })
  assert.deepEqual(adopt({ 'x a': 1 }, obs, 'radius'), { 'radius a': 9, 'x a': 1 })
  const rules = ['spacing', 'axe/']
  assert.deepEqual(shrinkCheck(null, null, rules), [])
  assert.equal(shrinkCheck({ 'spacing a': 1 }, null, rules).length, 1)
  assert.equal(shrinkCheck({ 'spacing a': 1 }, { 'spacing a': 1, 'spacing b': 1 }, rules).length, 1)
  assert.equal(shrinkCheck({ 'spacing a': 1 }, { 'spacing a': 2 }, rules).length, 1)
  assert.deepEqual(shrinkCheck({ 'spacing a': 3 }, { 'spacing a': 2, 'newrule a': 9 }, rules), [])
  const s = summarize([{ counts: { spacing: 2, radius: 0 } }, { counts: { spacing: 1, shadow: 4 } }])
  assert.deepEqual(s, { total: 7, byRule: { shadow: 4, spacing: 3 } })
  assert.equal(delta(null, { byRule: { a: 5 }, newRules: [] }), 'Design issues: 5 (first run)')
  const d = delta({ byRule: { spacing: 40, a: 1 } }, { byRule: { spacing: 31, a: 1, fresh: 20 }, newRules: ['fresh'] })
  assert.equal(d, `Design issues: 41 → 32 (${MINUS}9)\n  spacing 40 → 31 (${MINUS}9)`)
  assert.deepEqual(newRulesOf({ kitVersion: '1', byRule: { a: 1 } }, { kitVersion: '2', byRule: { a: 1, b: 2 } }), ['b'])
  assert.deepEqual(newRulesOf({ kitVersion: '1', byRule: {} }, { kitVersion: '1', byRule: { b: 2 } }), [])
  console.log('allowlist selftest ok')
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [cmd, arg] = process.argv.slice(2)
  if (cmd === 'selftest') selftest()
  else process.exit(main(cmd, arg))
}
