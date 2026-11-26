import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { count, diff, format, owns, type Violation } from './compare'
import { loadConfig, suffixes, type DesignKitConfig } from './config'

const mk = (rule: string, n: number): Violation[] =>
  Array.from({ length: n }, (_, i) => ({ rule, el: `div.a${i}`, prop: 'padding-left', value: '10px', want: '8|12' }))
const own = ['spacing', 'shadow']

// new only
let v = mk('spacing', 14)
let d = diff(count(v), { 'spacing s': 12 }, 's', own)
assert.deepEqual(d, { neu: [{ rule: 'spacing', observed: 14, allowed: 12 }], stale: [] })
const out = format('s', d, v)
assert.ok(out.startsWith('design-kit s: 1 new, 0 stale\nNEW    spacing'))
assert.ok(out.includes('14 > allowed 12'))
assert.ok(out.includes('div.a0 padding-left 10px (want 8|12)'))
assert.ok(out.includes('…(5 max)') && !out.includes('div.a5'))

// stale only
d = diff({}, { 'shadow s': 3 }, 's', own)
assert.deepEqual(d, { neu: [], stale: [{ rule: 'shadow', observed: 0, allowed: 3 }] })
assert.ok(format('s', d, []).includes('STALE  shadow'))
assert.ok(format('s', d, []).includes('0 < allowed 3'))

// equal
v = mk('spacing', 2)
d = diff(count(v), { 'spacing s': 2 }, 's', own)
assert.deepEqual(d, { neu: [], stale: [] })
assert.equal(format('s', d, v), '')

// axe prefix
assert.ok(owns('axe/color-contrast', ['axe/']))
assert.ok(!owns('axe/x', ['spacing']))
d = diff({ 'axe/label': 2 }, { 'axe/label s': 1 }, 's', ['axe/'])
assert.equal(d.neu[0].rule, 'axe/label')

// other-suffix and unowned keys ignored
d = diff({}, { 'spacing other': 5, 'skeleton s': 1 }, 's', own)
assert.deepEqual(d, { neu: [], stale: [] })

// exactly 5 samples: no cap marker
assert.ok(!format('s', diff(count(mk('spacing', 5)), {}, 's', own), mk('spacing', 5)).includes('5 max'))

// suffixes
const cfg = {
  routes: [{ slug: 'a', path: '/' }, { slug: 'b', path: '/b', themes: ['light'] }],
  themes: { light: {}, dark: {} },
} as unknown as DesignKitConfig
assert.deepEqual(suffixes(cfg).sort(), ['a-dark', 'a-light', 'a-states', 'b-light', 'b-states', 'global'])

// loadConfig
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dsk-'))
fs.writeFileSync(path.join(tmp, 'design-kit.config.json'), '{}')
assert.throws(() => loadConfig(tmp), /routes required/)
fs.writeFileSync(path.join(tmp, 'design-kit.config.json'), '{"routes":[{"slug":"h","path":"/"}],"type":{"sizes":[12]}}')
const c = loadConfig(tmp)
assert.deepEqual(c.type, { sizes: [12], weights: [400, 500, 600] })
assert.equal(c.maxElements, 3000)
fs.rmSync(tmp, { recursive: true })

console.log('compare ok')
