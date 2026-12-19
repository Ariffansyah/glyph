import type { FrontierEntry, Graph, GraphEdge, GraphFrame } from '../types/graph'
import type { StepSnapshot } from '../types/step'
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

type Caption = Pick<StepSnapshot<GraphFrame>, 'kind' | 'label' | 'note'>

export function createGraphTrace(graph: Graph, start: string) {
  const { steps, record } = createRecorder<GraphFrame>()
  const walk = startWalk(graph, start)

  function snapshot(caption: Caption, frontier: readonly FrontierEntry[]): void {
    const metrics = traceMetrics(walk, graph.nodes.length, frontier.length)
    record({ ...caption, metrics, frame: frameOf(walk, frontier) })
  }

  function finish(algorithm: string): void {
    walk.current = null
    walk.activeEdge = null
    const note = reachSummary({ algorithm, start, reached: walk.settled.length, total: graph.nodes.length })
    snapshot({ kind: 'done', label: 'Selesai', note }, [])
  }

  return { steps, snapshot, finish, ...walkActions(walk) }
}

function walkActions(walk: Walk) {
  const distance = (node: string): number => walk.distances[node] ?? Infinity
  const isSettled = (node: string): boolean => walk.settled.includes(node)

  function focus(node: string): void {
    walk.current = node
    walk.activeEdge = null
    walk.settled.push(node)
  }

  function examine(edge: Pick<GraphEdge, 'from' | 'to'>): void {
    walk.activeEdge = edge
    walk.examined += 1
  }

  function improve(node: string, value: number, parent: string): void {
    walk.distances[node] = value
    walk.parents[node] = parent
  }

  return { distance, isSettled, focus, examine, improve }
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

function traceMetrics({ settled, examined }: Walk, total: number, frontier: number) {
  return [
    { label: 'Dijelajahi', value: `${settled.length}/${total}` },
    { label: 'Frontier', value: String(frontier) },
    { label: 'Sisi diperiksa', value: String(examined) },
  ]
}

interface Reach {
  readonly algorithm: string
  readonly start: string
  readonly reached: number
  readonly total: number
}

function reachSummary({ algorithm, start, reached, total }: Reach): string {
  const unreachable = total - reached
  const tail = unreachable > 0 ? ` ${unreachable} simpul nggak punya jalur, jadi jaraknya tetap ∞.` : ''
  return `${algorithm} selesai: ${reached} dari ${total} simpul bisa dicapai dari ${start}.${tail}`
}
