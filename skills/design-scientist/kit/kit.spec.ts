import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page, type TestInfo } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'
import { type Violation } from './compare'
import { loadConfig, suffixes, type DesignKitConfig, type Route } from './config'
import { readAllowlist, settle } from './settle'

const cfg = loadConfig()
const RULES: Record<string, string[]> = JSON.parse(fs.readFileSync(path.resolve('e2e/design-kit/rules.json'), 'utf8'))
const PROBES = ['probe-core.js', 'probe-layers.js', 'probe-page.js'].map((f) => path.resolve('e2e/design-kit', f))
const PAGE_LEVEL = ['one-h1', 'title', 'pagination-rows', 'h-scroll']
const DRIVER_ONLY = ['focus-ring', 'reduced-motion', 'pagination-shape', 'h-scroll']

type Probe = { run: (n: string[], c: DesignKitConfig) => { violations: Violation[]; capped: boolean } }
type W = { __dsk: { rules: Record<string, unknown>; page: { run: (n: string[], c: DesignKitConfig) => Violation[] }; css: { scan: () => Violation[] } } & Probe }

async function injectProbes(page: Page) {
  for (const p of PROBES) await page.addScriptTag({ path: p })
}

async function openRoute(page: Page, route: Route, theme: string) {
  await page.addInitScript((t) => localStorage.setItem('theme', t), theme)
  await page.goto(route.path)
  if (route.click) await page.locator(route.click).first().click()
  await page.locator(route.ready ?? cfg.ready).first().waitFor({ state: 'visible' }).catch(() => {})
  await page.waitForLoadState('networkidle')
  await page.screenshot({ path: `test-results/shots/${route.slug}-${theme}.png`, fullPage: true })
}

async function axeViolations(page: Page): Promise<Violation[]> {
  const { violations } = await new AxeBuilder({ page }).withTags(cfg.axeTags).analyze()
  return violations.flatMap((v) => v.nodes.map((n) => ({ rule: `axe/${v.id}`, el: n.target.join(' ').slice(0, 80), value: v.help })))
}

async function probeViolations(page: Page, info: TestInfo): Promise<Violation[]> {
  await injectProbes(page)
  const { elementNames, pageNames } = await page.evaluate(
    ([names, pageLevel, driver]) => {
      const rules = (window as unknown as W).__dsk.rules
      return {
        elementNames: names.filter((n) => rules[n] && !driver.includes(n)),
        pageNames: pageLevel.filter((n) => names.includes(n) && n !== 'h-scroll'),
      }
    },
    [RULES.page, PAGE_LEVEL, DRIVER_ONLY] as const,
  )
  const el = await page.evaluate(([n, c]) => (window as unknown as W).__dsk.run(n, c), [elementNames, cfg] as const)
  if (el.capped) info.annotations.push({ type: 'walk-capped', description: 'maxElements reached' })
  const pg = await page.evaluate(([n, c]) => (window as unknown as W).__dsk.page.run(n, c), [pageNames, cfg] as const)
  return [...el.violations, ...pg]
}

async function focusRing(page: Page): Promise<Violation[]> {
  const out: Violation[] = []
  for (let i = 0; i < cfg.focus.tabs; i++) {
    await page.keyboard.press('Tab')
    const v = await page.evaluate(() => {
      const e = document.activeElement
      if (!e || e === document.body) return null
      const cs = getComputedStyle(e)
      const outline = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2
      if (outline || cs.boxShadow !== 'none') return null
      return e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + ' ' + (e.textContent ?? '').trim().slice(0, 30)
    })
    if (v) out.push({ rule: 'focus-ring', el: v.slice(0, 80), want: 'outline >=2px or box-shadow' })
  }
  return out
}

async function reducedMotion(page: Page): Promise<Violation[]> {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const els = await page.evaluate(() => {
    const T = /transform|translate|scale|rotate|all/
    const secs = (s: string) => s.split(',').some((x) => parseFloat(x) > 0)
    const hits: string[] = []
    for (const e of Array.from(document.body.querySelectorAll('*'))) {
      const cs = getComputedStyle(e)
      const tr = T.test(cs.transitionProperty) && secs(cs.transitionDuration)
      const an = cs.animationName !== 'none' && secs(cs.animationDuration)
      if (tr || an) hits.push(e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : ''))
    }
    return hits
  })
  return els.map((el) => ({ rule: 'reduced-motion', el: el.slice(0, 80), want: 'no transform motion' }))
}

async function viewportScroll(page: Page): Promise<Violation[]> {
  const out: Violation[] = []
  const height = page.viewportSize()?.height ?? 720
  for (const width of cfg.viewports) {
    await page.setViewportSize({ width, height })
    const v = await page.evaluate((c) => (window as unknown as W).__dsk.page.run(['h-scroll'], c), cfg)
    out.push(...v.map((x) => ({ ...x, el: `${x.el} @${width}` })))
  }
  return out
}

async function paginationShape(page: Page): Promise<Violation[]> {
  const shape = await page.evaluate((c) => (window as unknown as W).__dsk.page.run(['pagination-label'], c), cfg)
  if (shape.length) return shape.map((v) => ({ ...v, rule: 'pagination-shape' }))
  const has = await page.evaluate((re) => Array.from(document.body.querySelectorAll('*')).some((e) => !e.children.length && new RegExp(re).test((e.textContent ?? '').trim())), cfg.pagination.label)
  if (!has) return []
  const before = new URL(page.url()).searchParams.get(cfg.pagination.param)
  await page.getByRole('button', { name: /^next$/i }).first().click()
  const after = new URL(page.url()).searchParams.get(cfg.pagination.param)
  return before === after ? [{ rule: 'pagination-shape', el: 'Next', prop: 'url param', value: String(after), want: `${cfg.pagination.param} changes` }] : []
}

async function driverViolations(page: Page): Promise<Violation[]> {
  const out = [...(await focusRing(page)), ...(await reducedMotion(page)), ...(await viewportScroll(page))]
  return [...out, ...(await paginationShape(page))]
}

test.describe('design-kit', () => {
  for (const route of cfg.routes) {
    for (const theme of route.themes ?? Object.keys(cfg.themes)) {
      test(`${route.slug}-${theme}`, async ({ page }, info) => {
        await openRoute(page, route, theme)
        const violations = [...(await axeViolations(page)), ...(await probeViolations(page, info))]
        if (theme === 'light') violations.push(...(await driverViolations(page)))
        await settle(`${route.slug}-${theme}`, 'page', RULES.page, violations, info)
      })
    }
  }

  test('global', async ({ page }, info) => {
    const first = cfg.routes[0]
    await openRoute(page, first, 'light')
    await injectProbes(page)
    const violations = await page.evaluate(() => (window as unknown as W).__dsk.css.scan())
    await settle('global', 'global', RULES.global, violations, info)
  })

  test('allowlist orphans', () => {
    const valid = new Set(suffixes(cfg))
    const owned = Object.values(RULES).flat()
    const orphans = Object.keys(readAllowlist()).filter((k) => {
      const i = k.indexOf(' ')
      const rule = k.slice(0, i)
      return !valid.has(k.slice(i + 1)) || !(owned.includes(rule) || (owned.includes('axe/') && rule.startsWith('axe/')))
    })
    expect(orphans, 'orphaned allowlist keys').toEqual([])
  })
})
