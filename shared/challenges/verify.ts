import type { Challenge } from '../types/course'

export function canonical(value: unknown): string {
  return JSON.stringify(value, (_key, inner: unknown) => (isPlainObject(inner) ? sortKeys(inner) : inner)) ?? 'undefined'
}

export function sameValue(left: unknown, right: unknown): boolean {
  return canonical(left) === canonical(right)
}

export function solvesAll(challenge: Challenge, seed: number, outputs: readonly unknown[]): boolean {
  const cases = challenge.cases(seed)
  return outputs.length === cases.length && cases.every((testCase, index) => sameValue(testCase.expected, outputs[index]))
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function sortKeys(value: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(value).sort(([left], [right]) => left.localeCompare(right)))
}
