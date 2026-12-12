import { describe, expect, it } from 'vitest'
import { dfaEngine } from '../shared/engines/dfaEngine'
import { automatonPresets } from '../shared/presets/automatonPresets'
import type { Dfa } from '../shared/types/automaton'
import { checkWord, parseDfa } from '../shared/validators/automatonValidator'

function dfaFrom(source: string): Dfa {
  const result = parseDfa(source)
  if (!result.ok) throw new Error(result.errors.join('\n'))
  return result.value
}

const endsWithAb = dfaFrom('start q0\naccept q2\nq0 a q1\nq0 b q0\nq1 a q1\nq1 b q2\nq2 a q1\nq2 b q0')

describe('dfaEngine', () => {
  it('accepts a word that ends in the accepting state', () => {
    const steps = dfaEngine(endsWithAb, 'abbab')
    expect(steps).toHaveLength(7)
    expect(steps.at(-1)?.frame).toMatchObject({ state: 'q2', head: 5, status: 'accepted' })
  })

  it('rejects a word that ends elsewhere', () => {
    expect(dfaEngine(endsWithAb, 'aba').at(-1)?.kind).toBe('reject')
  })

  it('stops at a missing transition', () => {
    const steps = dfaEngine(dfaFrom('start s\naccept t\ns a t'), 'ba')
    expect(steps.at(-1)?.frame).toMatchObject({ state: 's', head: 0, status: 'rejected' })
  })

  it('accepts the empty word only when the start state accepts', () => {
    expect(dfaEngine(dfaFrom('start r0\naccept r0\nr0 1 r1'), '').at(-1)?.kind).toBe('accept')
  })
})

describe('automaton validation', () => {
  it('reports nondeterminism once per state and symbol', () => {
    const result = parseDfa('start q0\naccept q1\nq0 a q1\nq0 a q0\nq0 a q1')
    expect(result.ok ? [] : result.errors).toHaveLength(1)
  })

  it('numbers unreadable lines', () => {
    const result = parseDfa('start q0\naccept q0\nq0 ab q0')
    expect(result.ok ? [] : result.errors[0]).toMatch(/^Baris 3:/)
  })

  it('rejects symbols outside the alphabet', () => {
    expect(checkWord(endsWithAb, 'abc')).toHaveLength(1)
  })

  it('parses every preset and its sample word', () => {
    const problems = automatonPresets.flatMap(preset => {
      const result = parseDfa(preset.source)
      return result.ok ? checkWord(result.value, preset.word) : result.errors
    })
    expect(problems).toEqual([])
  })
})
