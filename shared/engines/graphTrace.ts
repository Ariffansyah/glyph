import type { FrontierEntry, Graph, GraphEdge, GraphFrame } from '../types/graph'
import type { StepKind } from '../types/step'
import { createRecorder } from './recorder'

export interface Neighbor {
  readonly node: string
  readonly weight: number
}

export type GraphTrace = ReturnType<typeof createGraphTrace>

export function neighborsOf(graph: Graph, node: string): Neighbor[] {
  return graph.edges
    .filter(edge => edge.from === node || edge.to === node)
    .map(edge => ({ node: edge.from === node ? edge.to : edge.from, weight: edge.weight }))
    .sort((left, right) => left.node.localeCompare(right.node))
}

export function createGraphTrace(graph: Graph, start: string) {
  const { steps, record } = createRecorder<GraphFrame>()
  const walk = startWalk(graph, start)

  const distance = (node: string): number => walk.distances[node] ?? Infinity
  const isSettled = (node: string): boolean => walk.settled.includes(node)

  function focus(node: string, edge: GraphFrame['activeEdge'] = null): void {
    walk.current = node
    walk.activeEdge = edge
    walk.settled.push(node)
  }

  function resume(node: string): void {
    walk.current = node
    walk.activeEdge = null
  }

  function examine(edge: Pick<GraphEdge, 'from' | 'to'>): void {
    walk.activeEdge = edge
    walk.examined += 1
  }

  function improve(node: string, value: number, parent: string): void {
    walk.distances[node] = value
    walk.parents[node] = parent
  }

  function snapshot(kind: StepKind, label: string, note: string, frontier: readonly FrontierEntry[]): void {
    const metrics = traceMetrics(walk.settled.length, graph.nodes.length, frontier.length, walk.examined)
    record({ kind, label, note, metrics, frame: frameOf(walk, frontier) })
  }

  function finish(algorithm: string): void {
    walk.current = null
    walk.activeEdge = null
    snapshot('done', 'Selesai', reachSummary(algorithm, start, walk.settled.length, graph.nodes.length), [])
  }

  return { steps, distance, isSettled, focus, resume, examine, improve, snapshot, finish }
}

interface Walk {
  current: string | null
  activeEdge: GraphFrame['activeEdge']
  examined: number
  readonly settled: string[]
  readonly distances: Record<string, number>
  readonly parents: Record<string, string>
}

function startWalk(graph: Graph, start: string): Walk {
  return {
    current: null,
    activeEdge: null,
    examined: 0,
    settled: [],
    distances: Object.fromEntries(graph.nodes.map(node => [node, node === start ? 0 : Infinity])),
    parents: {},
  }
}

// Copies the walk so every recorded step keeps its own state.
function frameOf(walk: Walk, frontier: readonly FrontierEntry[]): GraphFrame {
  return {
    current: walk.current,
    activeEdge: walk.activeEdge,
    frontier: [...frontier],
    settled: [...walk.settled],
    distances: { ...walk.distances },
    parents: { ...walk.parents },
  }
}

function traceMetrics(settled: number, total: number, frontier: number, examined: number) {
  return [
    { label: 'Dijelajahi', value: `${settled}/${total}` },
    { label: 'Frontier', value: String(frontier) },
    { label: 'Sisi diperiksa', value: String(examined) },
  ]
}

function reachSummary(algorithm: string, start: string, reached: number, total: number): string {
  const unreachable = total - reached
  const tail = unreachable > 0 ? ` ${unreachable} simpul tidak punya jalur, jadi jaraknya tetap ∞.` : ''
  return `${algorithm} selesai: ${reached} dari ${total} simpul terjangkau dari ${start}.${tail}`
}
