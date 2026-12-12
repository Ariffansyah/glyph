import type { FrontierEntry, Graph, GraphStep } from '../types/graph'
import { createGraphTrace, type GraphTrace, neighborsOf } from './graphTrace'

interface DfsRun {
  readonly graph: Graph
  readonly trace: GraphTrace
  readonly stack: string[]
}

export function dfsEngine(graph: Graph, start: string): readonly GraphStep[] {
  if (!graph.nodes.includes(start)) return []

  const run: DfsRun = { graph, trace: createGraphTrace(graph, start), stack: [start] }
  run.trace.snapshot('init', `Mulai dari ${start}`, `${start} masuk tumpukan dengan kedalaman 0. DFS menelusuri satu cabang sedalam mungkin sebelum mundur.`, stacked(run))
  run.trace.focus(start)
  run.trace.snapshot('focus', `Kunjungi ${start}`, `${start} ada di puncak tumpukan. Periksa tetangganya urut abjad dan masuki yang pertama belum dikunjungi.`, stacked(run))
  visit(run, start)
  run.trace.finish('DFS')
  return run.trace.steps
}

function visit(run: DfsRun, node: string): void {
  for (const { node: next } of neighborsOf(run.graph, node)) {
    run.trace.examine({ from: node, to: next })
    if (!run.trace.isSettled(next)) descend(run, node, next)
  }
}

function descend(run: DfsRun, node: string, next: string): void {
  const depth = run.trace.distance(node) + 1
  run.trace.improve(next, depth, node)
  run.trace.focus(next, { from: node, to: next })
  run.stack.push(next)
  run.trace.snapshot('focus', `Kunjungi ${next}`, `${next} adalah tetangga pertama ${node} yang belum dikunjungi. Masuk ke ${next} dengan kedalaman ${depth} dan taruh di puncak tumpukan.`, stacked(run))
  visit(run, next)
  run.stack.pop()
  run.trace.resume(node)
  run.trace.snapshot('focus', `Mundur ke ${node}`, `Semua tetangga ${next} sudah dikunjungi. Keluarkan ${next} dari tumpukan dan lanjutkan dari ${node}.`, stacked(run))
}

function stacked(run: DfsRun): FrontierEntry[] {
  return run.stack.map(node => ({ node, priority: run.trace.distance(node) }))
}
