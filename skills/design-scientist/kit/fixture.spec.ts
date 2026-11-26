import path from 'node:path'
import { test, expect, type Page } from '@playwright/test'
import { DEFAULTS, type DesignKitConfig } from './config'

const PROBE = path.resolve('e2e/design-kit/probe-core.js')
const RULES = ['spacing', 'radius', 'type-scale', 'tabular-nums', 'table-num-align']
const cfg = { ...DEFAULTS, routes: [] } as DesignKitConfig
const RESET = '<style>*{margin:0;padding:0;font-weight:400}</style>'

async function run(page: Page, body: string, c: DesignKitConfig = cfg, names = RULES) {
  await page.setContent(RESET + body)
  await page.addScriptTag({ path: PROBE })
  return page.evaluate(([n, k]) => (window as any).__dsk.run(n, k), [names, c] as const) as Promise<{
    violations: { rule: string }[]
    capped: boolean
  }>
}

const cases: [string, string, string, number][] = [
  ['spacing', 'padding 10px', '<div style="padding-left:10px">x</div>', 1],
  ['radius', 'all 4 corners 7px collapses to one', '<div style="width:50px;height:50px;border-radius:7px"></div>', 1],
  ['spacing', 'py-[10px] collapses to padding-block', '<div style="padding-top:10px;padding-bottom:10px">x</div>', 1],
  ['spacing', 'ml-auto resolved margin skipped', '<div style="width:200px"><div style="width:116.67px;height:10px;margin-left:auto"></div></div>', 0],
  ['radius', '7px radius', '<div style="width:50px;height:50px;border-top-left-radius:7px"></div>', 1],
  ['type-scale', '15px text', '<p style="font-size:15px">hello</p>', 1],
  ['type-scale', 'weight 700', '<p style="font-weight:700">hello</p>', 1],
  ['tabular-nums', 'money w/o tabular', '<span>$1,250</span>', 1],
  [
    'table-num-align',
    'numeric td left',
    '<table><tr><td style="text-align:left;font-variant-numeric:tabular-nums">42</td></tr></table>',
    1,
  ],
]

test.describe('design-kit probe-core', () => {
  test('clean fixture has no violations', async ({ page }) => {
    const { violations, capped } = await run(
      page,
      `<div style="padding:8px;border-radius:4px"><p style="font-size:16px;font-weight:500">Hello</p>
       <table><tr><td style="text-align:right;font-variant-numeric:tabular-nums">$1,250</td></tr></table>
       <span data-badge style="padding-left:2px;border-radius:999px">3</span></div>`.replace(
        '>3<',
        '><b style="font-variant-numeric:tabular-nums">3</b><',
      ),
    )
    expect(violations).toEqual([])
    expect(capped).toBe(false)
  })

  for (const [rule, name, html, n] of cases) {
    test(`${rule}: ${name}`, async ({ page }) => {
      const { violations } = await run(page, html)
      expect(violations.map((v) => v.rule)).toEqual(Array(n).fill(rule))
    })
  }

  test('invisible elements are ignored', async ({ page }) => {
    const { violations } = await run(page, '<div style="display:none;padding-left:10px">x</div>')
    expect(violations.length).toBe(0)
  })

  test('ignore selector is skipped', async ({ page }) => {
    const { violations } = await run(page, '<div data-dsk-ignore style="padding-left:10px">x</div>')
    expect(violations.length).toBe(0)
  })

  test('maxElements caps without violating', async ({ page }) => {
    const { violations, capped } = await run(page, '<div>a</div>'.repeat(10), { ...cfg, maxElements: 3 })
    expect(capped).toBe(true)
    expect(violations).toEqual([])
  })
})

const LAYERS = path.resolve('e2e/design-kit/probe-layers.js')
const LAYER_RULES = ['divider', 'box-depth', 'shadow', 'brand', 'transition-props', 'motion-duration']
const VARS =
  '<style>:root{--line:#e5e7eb;--gray-5:#d1d5db;--gray-6:#9ca3af;--primary:#2563eb;--brand-fg:#1d4ed8}</style>'
const BOX = 'border:1px solid var(--line)'

async function runLayers(page: Page, body: string, names: string[]) {
  await page.setContent(RESET + VARS + body)
  await page.addScriptTag({ path: PROBE })
  await page.addScriptTag({ path: LAYERS })
  const r = (await page.evaluate(([n, k]) => (window as any).__dsk.run(n, k), [names, cfg] as const)) as {
    violations: { rule: string }[]
  }
  return r.violations.map((v) => v.rule)
}

const layerCases: [string, string[], string, string[]][] = [
  [
    'clean layered fixture',
    LAYER_RULES,
    `<div style="${BOX};padding:8px">
       <p style="border-bottom:1px solid var(--gray-5);transition:opacity 200ms">Hi</p>
       <button data-variant="primary" style="border:0;background:var(--primary);color:var(--brand-fg)">Go</button>
       <div role="dialog" style="position:fixed;top:0;left:0;width:50px;height:50px;${BOX};box-shadow:0 2px 8px #0003">
         <div style="${BOX}">x</div></div></div>`,
    [],
  ],
  ['brand via color-mix', ['brand'], '<span style="color:color-mix(in srgb, #2563eb, #2563eb)">x</span>', ['brand']],
  ['ring shadow on static element', ['shadow'], '<div style="box-shadow:0 0 0 1px #ccc">x</div>', ['shadow']],
  ['absolute shadow', ['shadow'], '<div style="position:absolute;box-shadow:0 1px 2px #0002">x</div>', []],
  [
    'dialog root bounds box depth',
    ['box-depth'],
    `<div style="${BOX}"><div role="dialog" style="${BOX}"><div style="${BOX}">x</div></div></div>`,
    [],
  ],
  ['box depth over max', ['box-depth'], `<div style="${BOX}"><div style="${BOX}"><span>x</span></div></div>`, ['box-depth']],
  [
    'leaf chip inside a card is not a box',
    ['box-depth'],
    `<div style="${BOX}"><span style="background:#fee;border-radius:6px">x</span></div>`,
    [],
  ],
  ['4-side wrong divider collapses to one', ['divider'], '<div style="border:1px solid red">x</div>', ['divider']],
  [
    'tailwind transition-colors props pass',
    ['transition-props'],
    '<div style="transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-to;transition-duration:150ms">x</div>',
    [],
  ],
  ['transition: all', ['transition-props'], '<div style="transition:all 200ms">x</div>', ['transition-all']],
  ['non-whitelisted transition property', ['transition-props'], '<div style="transition:width 200ms">x</div>', ['transition-props']],
  ['transition 600ms', ['motion-duration'], '<div style="transition:opacity 600ms">x</div>', ['motion-duration']],
  ['wrong divider color', ['divider'], '<div style="border-bottom:1px solid red">x</div>', ['divider']],
]

test.describe('design-kit probe-layers', () => {
  for (const [name, names, html, want] of layerCases) {
    test(name, async ({ page }) => {
      expect(await runLayers(page, html, names)).toEqual(want)
    })
  }
})

const PAGE_PROBE = path.resolve('e2e/design-kit/probe-page.js')
const ELEMENT_PAGE_RULES = ['clickable', 'dead-link']
const PAGE_LEVEL = ['one-h1', 'title', 'pagination-rows', 'pagination-label', 'h-scroll']

async function runPageProbe(page: Page, body: string) {
  await page.setContent(RESET + (/<title/.test(body) ? body : '<title>Leads</title>' + body))
  await page.addScriptTag({ path: PROBE })
  await page.addScriptTag({ path: PAGE_PROBE })
  const all = await page.evaluate(
    ([n, p, k]) => {
      const d = (window as any).__dsk
      return [...d.run(n, k).violations, ...d.page.run(p, k), ...d.css.scan()] as { rule: string }[]
    },
    [ELEMENT_PAGE_RULES, PAGE_LEVEL, cfg] as const,
  )
  return all.map((v) => v.rule)
}

const H1 = '<h1>Leads</h1>'
const ROWS = '<tr><td>r</td></tr>'.repeat(60)
const NAV = '<button>Previous</button><span>1–50 of 60</span><button>Next</button>'

const pageCases: [string, string, string[]][] = [
  ['clean page', `${H1}<main><p>hi</p><button>Go</button><a href="/x">x</a></main>`, []],
  ['div onclick', `${H1}<div onclick="void 0">x</div>`, ['clickable']],
  ['data-click-ok div', `${H1}<div data-click-ok onclick="void 0">x</div>`, []],
  ['a href="#"', `${H1}<a href="#">x</a>`, ['dead-link']],
  ['two h1', `${H1}<h1>Again</h1>`, ['one-h1']],
  ['empty title', `<title></title>${H1}`, ['title']],
  ['60 rows, no pagination', `${H1}<table><tbody>${ROWS}</tbody></table>`, ['pagination-rows']],
  ['60 rows with pagination', `${H1}<table><tbody>${ROWS}</tbody></table><div>${NAV}</div>`, []],
  ['label without buttons', `${H1}<div><span>1–50 of 60</span></div>`, ['pagination-label']],
  ['wide div', `${H1}<div style="width:3000px">x</div>`, ['h-scroll']],
  ['hover outside media', `${H1}<style>a:hover{color:red}</style>`, ['hover-media']],
  ['hover inside media', `${H1}<style>@media (hover:hover){a:hover{color:red}}</style>`, []],
  ['transition: all', `${H1}<style>.x{transition:all .2s}</style>`, ['css-transition-all']],
]

test.describe('design-kit probe-page', () => {
  for (const [name, html, want] of pageCases) {
    test(name, async ({ page }) => {
      expect(await runPageProbe(page, html)).toEqual(want)
    })
  }
})
