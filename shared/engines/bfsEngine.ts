import type { FrontierEntry, Graph, GraphStep } from '../types/graph'
import { createGraphTrace, type GraphTrace, neighborsOf } from './graphTrace'

interface BfsRun {
  readonly graph: Graph
  readonly trace: GraphTrace
  readonly queue: string[]
}

export function bfsEngine(graph: Graph, start: string): readonly GraphStep[] {
  if (!graph.nodes.includes(start)) return []

  const run: BfsRun = { graph, trace: createGraphTrace(graph, start), queue: [start] }
  run.trace.snapshot('init', `Mulai dari ${start}`, `${start} masuk antrean dengan jarak 0. BFS mengabaikan bobot: jarak dihitung dalam jumlah sisi.`, queued(run))
  for (let node = run.queue.shift(); node !== undefined; node = run.queue.shift()) {
    explore(run, node)
  }
  run.trace.finish('BFS')
  return run.trace.steps
}

function explore(run: BfsRun, node: string): void {
  run.trace.focus(node)
  run.trace.snapshot('focus', `Ambil ${node}`, `${node} keluar dari depan antrean (jarak ${run.trace.distance(node)}). Periksa tetangganya satu per satu.`, queued(run))
  for (const neighbor of neighborsOf(run.graph, node)) {
    discover(run, node, neighbor.node)
  }
}

function discover(run: BfsRun, node: string, next: string): void {
  run.trace.examine({ from: node, to: next })
  const known = run.trace.distance(next)
  if (Number.isFinite(known)) {
    run.trace.snapshot('skip', `Lewati ${next}`, `${next} sudah ditemukan sebelumnya (jarak ${known}), jadi tidak masuk antrean lagi.`, queued(run))
    return
  }

  const hops = run.trace.distance(node) + 1
  run.trace.improve(next, hops, node)
  run.queue.push(next)
  run.trace.snapshot('update', `Temukan ${next}`, `${next} baru ditemukan lewat ${node}: jarak ${hops}. Masukkan ke belakang antrean.`, queued(run))
}

function queued(run: BfsRun): FrontierEntry[] {
  return run.queue.map(node => ({ node, priority: run.trace.distance(node) }))
}
