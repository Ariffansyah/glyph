import type { ParseResult } from '../types/result'
import { fail, succeed } from './result'

export interface NumberedValue<T> {
  readonly line: number
  readonly value: T
}

export const NAME_PATTERN = '[A-Za-z]\\w{0,3}'

export function parseLines<T>(
  source: string,
  parseLine: (text: string) => ParseResult<T>,
  emptyMessage: string,
): ParseResult<readonly NumberedValue<T>[]> {
  const lines = source
    .split('\n')
    .map((raw, index) => ({ line: index + 1, text: raw.trim().replace(/\s+/g, ' ') }))
    .filter(({ text }) => text.length > 0)
  if (lines.length === 0) return fail([emptyMessage])

  const results = lines.map(({ line, text }) => ({ line, result: parseLine(text) }))
  const errors = results.flatMap(({ line, result }) =>
    result.ok ? [] : result.errors.map(error => `Baris ${line}: ${error}`),
  )
  if (errors.length > 0) return fail(errors)

  return succeed(results.flatMap(({ line, result }) => (result.ok ? [{ line, value: result.value }] : [])))
}
