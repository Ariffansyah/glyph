import type { FrontierEntry, Graph, GraphEngine } from '../types/graph'
import { formatDistance } from '../utils/format'
import { createGraphTrace, type GraphTrace, type Neighbor, neighborsOf } from './graphTrace'

interface Run {
  readonly graph: Graph
  readonly trace: GraphTrace
}

export const dijkstraEngine: GraphEngine = (graph, start) => {
  if (!graph.nodes.includes(start)) return []

  const run: Run = { graph, trace: createGraphTrace(graph, start) }
  run.trace.snapshot({ kind: 'init', label: `Mulai dari ${start}`, note: `dist[${start}] = 0 dan simpul lain ∞. Antrean prioritas selalu ambil jarak sementara yang paling kecil.` }, openNodes(run))
  for (let node = closestOpen(run); node !== undefined; node = closestOpen(run)) {
    settle(run, node)
  }
  run.trace.finish('Dijkstra')
  return run.trace.steps
}

function settle(run: Run, node: string): void {
  run.trace.focus(node)
  run.trace.snapshot({ kind: 'focus', label: `Tetapkan ${node}`, note: `${node} jarak sementaranya paling kecil (${run.trace.distance(node)}), jadi jarak ini udah final.` }, openNodes(run))
  for (const neighbor of neighborsOf(run.graph, node).filter(({ node: next }) => !run.trace.isSettled(next))) {
    relax(run, node, neighbor)
  }
}

function relax(run: Run, node: string, { node: next, weight }: Neighbor): void {
  const { trace } = run
  trace.examine({ from: node, to: next })
  const base = trace.distance(node)
  const known = formatDistance(trace.distance(next))
  const candidate = base + weight
  const shown = `${base} + ${weight} = ${candidate}`
  if (candidate >= trace.distance(next)) {
    trace.snapshot({ kind: 'skip', label: `Pertahankan ${next}`, note: `${shown} ≥ ${known}, jadi dist[${next}] tetap ${known}.` }, openNodes(run))
    return
  }

  trace.improve(next, candidate, node)
  trace.snapshot({ kind: 'update', label: `Relaksasi ${node}→${next}`, note: `${shown} < ${known}, jadi dist[${next}] menjadi ${candidate} lewat ${node}.` }, openNodes(run))
}

function openNodes({ graph, trace }: Run): FrontierEntry[] {
  return graph.nodes
    .filter(node => Number.isFinite(trace.distance(node)) && !trace.isSettled(node))
    .map(node => ({ node, priority: trace.distance(node) }))
    .sort((left, right) => left.priority - right.priority || left.node.localeCompare(right.node))
}

function closestOpen(run: Run): string | undefined {
  return openNodes(run)[0]?.node
}
