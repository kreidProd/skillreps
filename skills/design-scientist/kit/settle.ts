import { expect, type TestInfo } from '@playwright/test'
import fs from 'node:fs'
import { count, diff, format, type Violation } from './compare'

export const readAllowlist = (): Record<string, number> => {
  try {
    return JSON.parse(fs.readFileSync('design-allowlist.json', 'utf8'))
  } catch {
    return {}
  }
}

export function writeObs(suffix: string, group: string, counts: Record<string, number>) {
  fs.mkdirSync('test-results/dsk', { recursive: true })
  fs.writeFileSync(`test-results/dsk/${suffix}.${group}.json`, JSON.stringify({ suffix, group, counts }))
}

export async function settle(suffix: string, group: string, owned: string[], violations: Violation[], info: TestInfo) {
  writeObs(suffix, group, count(violations))
  await info.attach('dsk.json', { body: JSON.stringify(violations, null, 2), contentType: 'application/json' })
  const d = diff(count(violations), readAllowlist(), suffix, owned)
  expect.soft(format(suffix, d, violations), `design-kit ${suffix}`).toBe('')
}
