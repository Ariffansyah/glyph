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
  const distances: Record<string, number> = Object.fromEntries(graph.nodes.map(node => [node, node === start ? 0 : Infinity]))
  const parents: Record<string, string> = {}
  const settled: string[] = []
  let current: string | null = null
  let activeEdge: GraphFrame['activeEdge'] = null
  let examined = 0

  const distance = (node: string): number => distances[node] ?? Infinity
  const isSettled = (node: string): boolean => settled.includes(node)

  function focus(node: string, edge: GraphFrame['activeEdge'] = null): void {
    current = node
    activeEdge = edge
    settled.push(node)
  }

  function resume(node: string): void {
    current = node
    activeEdge = null
  }

  function examine(edge: Pick<GraphEdge, 'from' | 'to'>): void {
    activeEdge = edge
    examined += 1
  }

  function improve(node: string, value: number, parent: string): void {
    distances[node] = value
    parents[node] = parent
  }

  function snapshot(kind: StepKind, label: string, note: string, frontier: readonly FrontierEntry[]): void {
    record({
      kind,
      label,
      note,
      metrics: traceMetrics(settled.length, graph.nodes.length, frontier.length, examined),
      frame: { current, activeEdge, frontier: [...frontier], settled: [...settled], distances: { ...distances }, parents: { ...parents } },
    })
  }

  function finish(algorithm: string): void {
    current = null
    activeEdge = null
    snapshot('done', 'Selesai', reachSummary(algorithm, start, settled.length, graph.nodes.length), [])
  }

  return { steps, distance, isSettled, focus, resume, examine, improve, snapshot, finish }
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
