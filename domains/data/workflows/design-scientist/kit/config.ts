import fs from 'node:fs'
import path from 'node:path'

export type Route = {
  slug: string
  path: string
  click?: string
  ready?: string
  themes?: string[]
  empty?: string
}

export type DesignKitConfig = {
  routes: Route[]
  themes: Record<string, { localStorage?: Record<string, string> }>
  ready: string
  startPath?: string
  ignore: string
  maxElements: number
  titleGeneric: string
  axeTags: string[]
  spacing: { scale: number[]; fine: number[]; fineWithin: string }
  radius: { allowed: number[]; pillWithin: string }
  type: { sizes: number[]; weights: number[] }
  divider: { width: number; colorVars: string[]; except: string }
  maxBoxDepth: number
  floating: string
  depthOk?: string
  brand: { vars: string[]; allowedWithin: string }
  motion: { properties: string[]; maxMs: number }
  viewports: number[]
  focus: { tabs: number }
  pagination: { maxRows: number; rows: string; label: string; param: string }
  loading: { skeleton: string; spinner: string; atMs: number; delayMs: number }
  empty: { selector: string }
  prefetch: { links: string; rowLinks: string }
  budget: {
    routes: string[]
    ms: number
    network: { latency: number; download: number; upload: number }
    cpu: number
    entryGzipKb: number
    totalGzipKb?: number
  }
}

export const DEFAULTS: Omit<DesignKitConfig, 'routes'> = {
  themes: { light: { localStorage: { theme: 'light' } }, dark: { localStorage: { theme: 'dark' } } },
  ready: 'main',
  startPath: '/',
  ignore: '[data-dsk-ignore]',
  maxElements: 3000,
  titleGeneric: 'App',
  axeTags: ['wcag2a', 'wcag2aa', 'wcag21aa'],
  spacing: { scale: [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64], fine: [2], fineWithin: 'svg, [data-badge], [data-icon]' },
  radius: { allowed: [0, 4, 6], pillWithin: '[data-badge], [data-chip], [data-avatar], [role=switch]' },
  type: { sizes: [11, 12, 13, 14, 16, 20, 24, 32], weights: [400, 500, 600] },
  divider: { width: 1, colorVars: ['--line', '--gray-5', '--gray-6'], except: 'input, select, textarea' },
  maxBoxDepth: 1,
  depthOk: '',
  floating: '[role=dialog],[role=menu],[role=listbox],[role=tooltip],[popover],[data-radix-popper-content-wrapper]',
  brand: { vars: ['--primary', '--brand-fg'], allowedWithin: 'button[data-variant=primary], a[aria-current=page]' },
  motion: {
    properties: ['opacity', 'transform', 'translate', 'scale', 'rotate', 'background-color', 'color', 'border-color', 'outline-color', 'text-decoration-color', 'fill', 'stroke'],
    maxMs: 300,
  },
  viewports: [1280, 1024],
  focus: { tabs: 12 },
  pagination: { maxRows: 50, rows: 'tbody tr, [role=row], [role=listitem]', label: '^\\d+–\\d+ of \\d+$', param: 'page' },
  loading: { skeleton: '[data-skeleton]', spinner: '.animate-spin, [role=progressbar]', atMs: 300, delayMs: 1200 },
  empty: { selector: '[data-empty-state]' },
  prefetch: { links: 'nav a[href]', rowLinks: "main a[href^='/job/']" },
  budget: {
    routes: ['home', 'leads-list'],
    ms: 1500,
    network: { latency: 40, download: 1310720, upload: 768000 },
    cpu: 1,
    entryGzipKb: 200,
  },
}

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)

export function loadConfig(dir = process.cwd()): DesignKitConfig {
  const user = JSON.parse(fs.readFileSync(path.join(dir, 'design-kit.config.json'), 'utf8')) as Record<string, unknown>
  if (!Array.isArray(user.routes) || !user.routes.length) throw new Error('design-kit.config.json: routes required')
  const out: Record<string, unknown> = { ...DEFAULTS }
  for (const [k, v] of Object.entries(user)) {
    const d = (DEFAULTS as Record<string, unknown>)[k]
    out[k] = isObj(v) && isObj(d) ? { ...d, ...v } : v
  }
  return out as DesignKitConfig
}

export function suffixes(cfg: DesignKitConfig): string[] {
  const all = new Set<string>(['global'])
  for (const r of cfg.routes) {
    for (const t of r.themes ?? Object.keys(cfg.themes)) all.add(`${r.slug}-${t}`)
    all.add(`${r.slug}-light`)
    all.add(`${r.slug}-states`)
  }
  return [...all]
}
