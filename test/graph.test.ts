import { describe, expect, it } from 'vitest'
import { bfsEngine } from '../shared/engines/bfsEngine'
import { dijkstraEngine } from '../shared/engines/dijkstraEngine'
import { graphPresets } from '../shared/presets/graphPresets'
import type { Graph, GraphStep } from '../shared/types/graph'
import { parseGraph } from '../shared/validators/inputValidator'

function graphFrom(source: string): Graph {
  const result = parseGraph(source)
  if (!result.ok) throw new Error(result.errors.join('\n'))
  return result.value
}

const lastFrame = (steps: readonly GraphStep[]) => steps.at(-1)?.frame

const shortcut = graphFrom('S T 9\nS A 2\nA B 2\nB T 2')

describe('graph engines', () => {
  it('BFS counts hops, so the direct edge wins', () => {
    expect(lastFrame(bfsEngine(shortcut, 'S'))?.distances).toEqual({ S: 0, T: 1, A: 1, B: 2 })
  })

  it('Dijkstra finds the cheaper detour and records its parent chain', () => {
    const frame = lastFrame(dijkstraEngine(shortcut, 'S'))
    expect(frame?.distances).toEqual({ S: 0, T: 6, A: 2, B: 4 })
    expect(frame?.parents.T).toBe('B')
  })

  it('leaves unreachable nodes at infinity and numbers steps from 1', () => {
    const steps = dijkstraEngine(graphFrom('A B 2\nC D 1'), 'A')
    expect(lastFrame(steps)?.distances.C).toBe(Infinity)
    expect(steps.map(step => step.id)).toEqual(steps.map((_, index) => index + 1))
    expect(steps.at(-1)?.kind).toBe('done')
  })

  it('returns no steps for an unknown start node', () => {
    expect(bfsEngine(shortcut, 'Z')).toEqual([])
  })

  it('freezes every snapshot', () => {
    expect(bfsEngine(shortcut, 'S').every(step => Object.isFrozen(step))).toBe(true)
  })

  it('parses every preset', () => {
    expect(graphPresets.map(preset => parseGraph(preset.source).ok)).not.toContain(false)
  })
})

describe('graph validation', () => {
  it('rejects self-loops with the line number', () => {
    const result = parseGraph('A A 3\nA B')
    expect(result.ok ? [] : result.errors).toEqual(['Baris 1: A tidak boleh terhubung ke dirinya sendiri.'])
  })

  it('rejects an edge written twice in either direction', () => {
    const result = parseGraph('A B 1\nB A 2')
    expect(result.ok ? [] : result.errors).toEqual(['Baris 2: sisi A B sudah ditulis sebelumnya.'])
  })

  it('defaults a missing weight to 1', () => {
    expect(graphFrom('A B').edges).toEqual([{ from: 'A', to: 'B', weight: 1 }])
  })
})
