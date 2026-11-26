export type Violation = { rule: string; el: string; prop?: string; value?: string; want?: string }
export type Delta = { rule: string; observed: number; allowed: number }
export type Diff = { neu: Delta[]; stale: Delta[] }

export function count(v: Violation[]): Record<string, number> {
  const out: Record<string, number> = {}
  for (const x of v) out[x.rule] = (out[x.rule] ?? 0) + 1
  return out
}

export function owns(rule: string, ownedRules: string[]): boolean {
  return ownedRules.includes(rule) || (ownedRules.includes('axe/') && rule.startsWith('axe/'))
}

export function diff(
  observed: Record<string, number>,
  allowlist: Record<string, number>,
  suffix: string,
  ownedRules: string[],
): Diff {
  const allowed: Record<string, number> = {}
  for (const [key, n] of Object.entries(allowlist)) {
    const i = key.indexOf(' ')
    if (key.slice(i + 1) === suffix && owns(key.slice(0, i), ownedRules)) allowed[key.slice(0, i)] = n
  }
  const neu: Delta[] = []
  const stale: Delta[] = []
  for (const rule of new Set([...Object.keys(observed), ...Object.keys(allowed)])) {
    const o = observed[rule] ?? 0
    const a = allowed[rule] ?? 0
    if (o > a) neu.push({ rule, observed: o, allowed: a })
    else if (o < a) stale.push({ rule, observed: o, allowed: a })
  }
  return { neu, stale }
}

const sample = (v: Violation) =>
  [v.el, v.prop, v.value].filter(Boolean).join(' ') + (v.want ? ` (want ${v.want})` : '')

export function format(suffix: string, d: Diff, violations: Violation[]): string {
  if (!d.neu.length && !d.stale.length) return ''
  const lines = [`design-kit ${suffix}: ${d.neu.length} new, ${d.stale.length} stale`]
  for (const n of d.neu) {
    const vs = violations.filter((v) => v.rule === n.rule)
    const s = vs.slice(0, 5).map(sample).join(' · ') + (vs.length > 5 ? ' · …(5 max)' : '')
    lines.push(`NEW    ${n.rule.padEnd(11)} ${n.observed} > allowed ${n.allowed}   ${s}`)
  }
  for (const s of d.stale)
    lines.push(`STALE  ${s.rule.padEnd(11)} ${s.observed} < allowed ${s.allowed}    lower it: node e2e/design-kit/allowlist.mjs update`)
  return lines.join('\n')
}
