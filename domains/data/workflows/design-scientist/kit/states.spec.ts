import { expect, test, type Browser, type BrowserContext, type Page } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'
import { type Violation } from './compare'
import { loadConfig, type DesignKitConfig, type Route } from './config'
import { settle } from './settle'

const cfg = loadConfig()
const RULES: Record<string, string[]> = JSON.parse(fs.readFileSync(path.resolve('e2e/design-kit/rules.json'), 'utf8'))
type Env = { browser: Browser; baseURL?: string }

// ponytail: Vite dev serves route chunks as /src/pages/X.tsx?t=… (not *.js), so match any script-ish URL.
// Delaying the lazy route module is what makes the route "pending" in demo mode: data comes from
// localStorage (src/lib/backend.ts demoBackend) so there is no network fetch to delay instead.
const SCRIPT = /\.(?:[jt]sx?|mjs)(?:\?|$)/
const isScript = (u: URL) => SCRIPT.test(u.pathname + u.search)
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function withPage<T>(env: Env, fn: (page: Page, ctx: BrowserContext) => Promise<T>): Promise<T> {
  const ctx = await env.browser.newContext({ baseURL: env.baseURL })
  try {
    await ctx.addInitScript(() => localStorage.setItem('theme', 'light'))
    return await fn(await ctx.newPage(), ctx)
  } finally {
    await ctx.close()
  }
}

// Ready = the ready selector is visible and no spinner is left (the Suspense fallback sits inside <main>).
async function settled(page: Page, ready: string, ms: number): Promise<boolean> {
  try {
    await page.locator(ready).first().waitFor({ state: 'visible', timeout: ms })
    await expect(page.locator(cfg.loading.spinner)).toHaveCount(0, { timeout: ms })
    return true
  } catch {
    return false
  }
}

const readyOf = (r?: Route) => r?.ready ?? cfg.ready

// ---- skeleton -------------------------------------------------------------------------------

const clientNav = (page: Page, to: string) =>
  page.evaluate((p) => {
    history.pushState({}, '', p)
    dispatchEvent(new PopStateEvent('popstate'))
  }, to)

async function skeletonState(page: Page, ready: string): Promise<'ok' | 'spinner' | 'blank'> {
  const vis = (s: string) => page.locator(s).first().isVisible()
  if (await vis(cfg.loading.skeleton)) return 'ok'
  if (await vis(cfg.loading.spinner)) return 'spinner'
  return (await vis(ready)) ? 'ok' : 'blank'
}

async function skeleton(env: Env, route: Route): Promise<Violation[]> {
  const L = cfg.loading
  const startPath = cfg.startPath || '/'
  return withPage(env, async (page) => {
    await page.goto(startPath)
    await settled(page, cfg.ready, 10_000)
    // Reach the click-from page undelayed, so only the target navigation is pending.
    if (route.click) {
      await clientNav(page, route.path)
      await settled(page, cfg.ready, 10_000)
    }
    await page.route(isScript, async (r) => {
      await sleep(L.delayMs)
      await r.continue().catch(() => {})
    })
    if (route.click) await page.locator(route.click).first().click()
    else if (route.path !== startPath) await clientNav(page, route.path)
    await sleep(L.atMs)
    const state = await skeletonState(page, readyOf(route))
    return state === 'ok' ? [] : [{ rule: 'skeleton', el: route.slug, value: state, want: `${L.skeleton} or ready at ${L.atMs}ms` }]
  })
}

// ---- prefetch -------------------------------------------------------------------------------

async function prefetchHrefs(env: Env): Promise<string[]> {
  const { links, rowLinks } = cfg.prefetch
  const startPath = cfg.startPath || '/'
  return withPage(env, async (page) => {
    await page.goto(startPath)
    await settled(page, cfg.ready, 10_000)
    const attr = (sel: string) => page.locator(sel).evaluateAll((els) => els.filter((e) => (e as HTMLElement).offsetParent).map((e) => e.getAttribute('href') ?? ''))
    const row = (await attr(rowLinks)).slice(0, 1)
    return [...new Set([...(await attr(links)), ...row])].filter(Boolean)
  })
}

async function prefetchOne(env: Env, href: string): Promise<Violation[]> {
  const startPath = cfg.startPath || '/'
  return withPage(env, async (page) => {
    await page.goto(startPath)
    await settled(page, cfg.ready, 10_000)
    const link = page.locator(`a[href=${JSON.stringify(href)}]`).first()
    await link.hover()
    await page.waitForTimeout(300)
    await page.route(isScript, (r) => r.abort())
    await link.click()
    await page.waitForTimeout(50)
    const target = cfg.routes.find((r) => r.path === href && !r.click)
    return (await settled(page, readyOf(target), 1000)) ? [] : [{ rule: 'prefetch', el: href, want: 'route ready <1000ms with scripts blocked' }]
  })
}

async function prefetch(env: Env): Promise<Violation[]> {
  const out: Violation[] = []
  for (const href of await prefetchHrefs(env)) out.push(...(await prefetchOne(env, href)))
  return out
}

// ---- empty state ----------------------------------------------------------------------------

async function emptyState(env: Env, route: Route): Promise<Violation[]> {
  if (!route.empty) return []
  const sel = cfg.empty.selector
  return withPage(env, async (page) => {
    await page.goto(route.empty!)
    const box = page.locator(sel).first()
    const shown = await box.waitFor({ state: 'visible', timeout: 5000 }).then(() => true, () => false)
    const actionable = shown && (await box.locator('button, a[href]').count()) > 0
    return actionable ? [] : [{ rule: 'empty-state', el: route.empty!, want: `${sel} with a button or link` }]
  })
}

// ---- load budget ----------------------------------------------------------------------------

async function loadBudget(env: Env, route: Route): Promise<Violation[]> {
  const b = cfg.budget
  if (!b.routes.includes(route.slug)) return []
  return withPage(env, async (page, ctx) => {
    const cdp = await ctx.newCDPSession(page)
    await cdp.send('Network.enable')
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: b.network.latency, downloadThroughput: b.network.download, uploadThroughput: b.network.upload })
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: b.cpu })
    const t0 = Date.now()
    await page.goto(route.path)
    await settled(page, readyOf(route), 60_000)
    const ms = Date.now() - t0
    return ms > b.ms ? [{ rule: 'load-budget', el: route.slug, value: `${ms}ms`, want: `<=${b.ms}ms` }] : []
  })
}

// ---- runner ---------------------------------------------------------------------------------

const on = (k: keyof DesignKitConfig) => !!cfg[k]

test.describe('design-kit states', () => {
  test.describe.configure({ mode: 'default' })  // default, not serial: one failure must not skip later routes (bootstrap would miss them)
  test.skip(!on('loading') && !on('empty') && !on('prefetch') && !on('budget'), 'no states config blocks')

  for (const [i, route] of cfg.routes.entries()) {
    test(`${route.slug}-states`, async ({ browser, baseURL }, info) => {
      test.setTimeout(180_000)
      const env: Env = { browser, baseURL }
      const violations: Violation[] = []
      if (on('loading')) violations.push(...(await skeleton(env, route)))
      if (on('prefetch') && i === 0) violations.push(...(await prefetch(env)))
      if (on('empty')) violations.push(...(await emptyState(env, route)))
      if (on('budget')) violations.push(...(await loadBudget(env, route)))
      await settle(`${route.slug}-states`, 'states', RULES.states, violations, info)
    })
  }
})
