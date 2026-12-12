import type { FrontierEntry, Graph, GraphEngine } from '../types/graph'
import { formatDistance } from '../utils/format'
import { createGraphTrace, type GraphTrace, type Neighbor, neighborsOf } from './graphTrace'

export interface PriorityRule {
  readonly name: string
  readonly key: string
  readonly intro: string
  readonly settle: (node: string, value: number) => readonly [label: string, note: string]
  readonly updateLabel: (node: string, next: string) => string
  readonly cost: (base: number, weight: number) => number
  readonly show: (base: number, weight: number) => string
}

interface PriorityRun {
  readonly graph: Graph
  readonly trace: GraphTrace
  readonly rule: PriorityRule
}

export function priorityEngine(rule: PriorityRule): GraphEngine {
  return (graph, start) => {
    if (!graph.nodes.includes(start)) return []

    const run: PriorityRun = { graph, trace: createGraphTrace(graph, start), rule }
    run.trace.snapshot('init', `Mulai dari ${start}`, `${rule.key}[${start}] = 0 dan simpul lain ∞. ${rule.intro}`, openNodes(run))
    for (let node = closestOpen(run); node !== undefined; node = closestOpen(run)) {
      settle(run, node)
    }
    run.trace.finish(rule.name)
    return run.trace.steps
  }
}

function settle(run: PriorityRun, node: string): void {
  run.trace.focus(node)
  const [label, note] = run.rule.settle(node, run.trace.distance(node))
  run.trace.snapshot('focus', label, note, openNodes(run))
  for (const neighbor of neighborsOf(run.graph, node).filter(({ node: next }) => !run.trace.isSettled(next))) {
    relax(run, node, neighbor)
  }
}

function relax(run: PriorityRun, node: string, { node: next, weight }: Neighbor): void {
  const { trace, rule } = run
  trace.examine({ from: node, to: next })
  const base = trace.distance(node)
  const known = formatDistance(trace.distance(next))
  const candidate = rule.cost(base, weight)
  const shown = rule.show(base, weight)
  if (candidate >= trace.distance(next)) {
    trace.snapshot('skip', `Pertahankan ${next}`, `${shown} ≥ ${known}, jadi ${rule.key}[${next}] tetap ${known}.`, openNodes(run))
    return
  }

  trace.improve(next, candidate, node)
  trace.snapshot('update', rule.updateLabel(node, next), `${shown} < ${known}, jadi ${rule.key}[${next}] menjadi ${candidate} lewat ${node}.`, openNodes(run))
}

function openNodes({ graph, trace }: PriorityRun): FrontierEntry[] {
  return graph.nodes
    .filter(node => Number.isFinite(trace.distance(node)) && !trace.isSettled(node))
    .map(node => ({ node, priority: trace.distance(node) }))
    .sort((left, right) => left.priority - right.priority || left.node.localeCompare(right.node))
}

function closestOpen(run: PriorityRun): string | undefined {
  return openNodes(run)[0]?.node
}
