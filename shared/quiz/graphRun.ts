import { graphAlgorithms } from '../engines/graphAlgorithms'
import { neighborsOf } from '../engines/graphTrace'
import { randomGraph } from '../generators/randomModels'
import type { Graph, GraphAlgorithm, GraphFrame, GraphStep } from '../types/graph'
import { pickOne, type Random, randomInt } from '../utils/random'

export const START = 'A'

export interface GraphRun {
  readonly algorithm: GraphAlgorithm
  readonly graph: Graph
  readonly steps: readonly GraphStep[]
  readonly final: GraphFrame
}

export function runGraph(random: Random, algorithm: GraphAlgorithm): GraphRun {
  const { engine, weighted } = graphAlgorithms[algorithm]
  const graph = randomGraph(random, randomInt(random, 5, 6), weighted ? 9 : 1)
  const steps = engine(graph, START)
  return { algorithm, graph, steps, final: frameAt(steps, -1) }
}

export function finalFrameOf(run: GraphRun, algorithm: GraphAlgorithm): GraphFrame {
  return frameAt(graphAlgorithms[algorithm].engine(run.graph, START), -1)
}

export function stepAt(steps: readonly GraphStep[], index: number): GraphStep {
  const step = steps.at(index)
  if (!step) throw new Error('Langkah tidak ditemukan.')
  return step
}

export function frameAt(steps: readonly GraphStep[], index: number): GraphFrame {
  return stepAt(steps, index).frame
}

export function distanceIn(frame: GraphFrame, node: string): number {
  return frame.distances[node] ?? Infinity
}

export function weightOf(graph: Graph, from: string, to: string): number {
  return neighborsOf(graph, from).find(neighbor => neighbor.node === to)?.weight ?? 0
}

export function otherNode(random: Random, graph: Graph): string {
  return pickOne(random, graph.nodes.filter(node => node !== START))
}

export function pathTo(parents: Readonly<Record<string, string>>, node: string): string[] {
  const parent = parents[node]
  return parent === undefined ? [node] : [...pathTo(parents, parent), node]
}

export function openAround(graph: Graph, frame: GraphFrame): readonly string[] {
  const open = graph.nodes.filter(node => !frame.settled.includes(node))
  return open.length > 3 ? open : graph.nodes
}

export function awayFromCurrent(graph: Graph, frame: GraphFrame): readonly string[] {
  return graph.nodes.filter(node => node !== frame.current)
}

export function figureOf(run: GraphRun, frame: GraphFrame) {
  return { kind: 'graph', graph: run.graph, frame, weighted: graphAlgorithms[run.algorithm].weighted } as const
}
