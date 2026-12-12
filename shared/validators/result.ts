import type { ParseResult } from '../types/result'

type Check = readonly [failed: boolean, message: string]

export function succeed<T>(value: T): ParseResult<T> {
  return { ok: true, value }
}

export function fail<T>(errors: readonly string[]): ParseResult<T> {
  return { ok: false, errors }
}

export function failedChecks(checks: readonly Check[]): string[] {
  return checks.filter(([failed]) => failed).map(([, message]) => message)
}
