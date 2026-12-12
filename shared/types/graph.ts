import type { StepSnapshot } from './step'

export type GraphAlgorithm = 'bfs' | 'dfs' | 'dijkstra' | 'prim'

export interface GraphEdge {
  readonly from: string
  readonly to: string
  readonly weight: number
}

export interface Graph {
  readonly nodes: readonly string[]
  readonly edges: readonly GraphEdge[]
}

export interface FrontierEntry {
  readonly node: string
  readonly priority: number
}

export interface GraphFrame {
  readonly current: string | null
  readonly activeEdge: Pick<GraphEdge, 'from' | 'to'> | null
  readonly frontier: readonly FrontierEntry[]
  readonly settled: readonly string[]
  readonly distances: Readonly<Record<string, number>>
  readonly parents: Readonly<Record<string, string>>
}

export type GraphStep = StepSnapshot<GraphFrame>

export type GraphEngine = (graph: Graph, start: string) => readonly GraphStep[]
