import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, ref } from 'vue'
import { useSimulation } from '../app/composables/useSimulation'
import { bfsEngine } from '../shared/engines/bfsEngine'

const graph = { nodes: ['A', 'B'], edges: [{ from: 'A', to: 'B', weight: 1 }] }

function setup() {
  const steps = ref(bfsEngine(graph, 'A'))
  const scope = effectScope()
  const simulation = scope.run(() => useSimulation(steps))
  if (!simulation) throw new Error('scope did not run')
  return { steps, scope, simulation, last: steps.value.length - 1 }
}

describe('useSimulation', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('keeps the position inside the steps', () => {
    const { simulation, last } = setup()
    simulation.seek(-5)
    expect(simulation.index.value).toBe(0)
    simulation.seek(999)
    expect(simulation.index.value).toBe(last)
  })

  it('plays one step per tick and stops at the end', () => {
    const { simulation, last } = setup()
    simulation.toggle()
    vi.advanceTimersByTime(900)
    expect(simulation.index.value).toBe(1)
    vi.advanceTimersByTime(900 * last)
    expect(simulation.index.value).toBe(last)
    expect(simulation.playing.value).toBe(false)
  })

  it('pauses on toggle and on seek', () => {
    const { simulation } = setup()
    simulation.toggle()
    simulation.toggle()
    expect(simulation.playing.value).toBe(false)
    simulation.toggle()
    simulation.seek(1)
    expect(simulation.playing.value).toBe(false)
  })

  it('rewinds when the steps change and clears its timer with the scope', async () => {
    const { simulation, steps, scope } = setup()
    simulation.seek(2)
    steps.value = bfsEngine(graph, 'B')
    await nextTick()
    expect(simulation.index.value).toBe(0)
    simulation.toggle()
    scope.stop()
    expect(vi.getTimerCount()).toBe(0)
  })
})
