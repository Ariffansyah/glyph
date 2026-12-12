import type { GraphAlgorithm, GraphEngine } from '../types/graph'
import { bfsEngine } from './bfsEngine'
import { dfsEngine } from './dfsEngine'
import { dijkstraEngine } from './dijkstraEngine'
import { primEngine } from './primEngine'

interface GraphAlgorithmInfo {
  readonly engine: GraphEngine
  readonly weighted: boolean
}

export const graphAlgorithms: Readonly<Record<GraphAlgorithm, GraphAlgorithmInfo>> = {
  bfs: { engine: bfsEngine, weighted: false },
  dfs: { engine: dfsEngine, weighted: false },
  dijkstra: { engine: dijkstraEngine, weighted: true },
  prim: { engine: primEngine, weighted: true },
}
