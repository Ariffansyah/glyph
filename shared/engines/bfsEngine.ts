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
  run.trace.snapshot({ kind: 'init', label: `Mulai dari ${start}`, note: `${start} masuk antrean dengan jarak 0. BFS nggak peduli bobot: jarak dihitung dari jumlah sisi.` }, queued(run))
  for (let node = run.queue.shift(); node !== undefined; node = run.queue.shift()) {
    explore(run, node)
  }
  run.trace.finish('BFS')
  return run.trace.steps
}

function explore(run: BfsRun, node: string): void {
  run.trace.focus(node)
  run.trace.snapshot({ kind: 'focus', label: `Ambil ${node}`, note: `${node} diambil dari depan antrean (jarak ${run.trace.distance(node)}). Sekarang cek tetangganya satu-satu.` }, queued(run))
  for (const neighbor of neighborsOf(run.graph, node)) {
    discover(run, node, neighbor.node)
  }
}

function discover(run: BfsRun, node: string, next: string): void {
  run.trace.examine({ from: node, to: next })
  const known = run.trace.distance(next)
  if (Number.isFinite(known)) {
    run.trace.snapshot({ kind: 'skip', label: `Lewati ${next}`, note: `${next} udah pernah ketemu (jarak ${known}), jadi nggak masuk antrean lagi.` }, queued(run))
    return
  }

  const hops = run.trace.distance(node) + 1
  run.trace.improve(next, hops, node)
  run.queue.push(next)
  run.trace.snapshot({ kind: 'update', label: `Temukan ${next}`, note: `${next} baru ketemu lewat ${node}: jaraknya ${hops}. Masukin ke belakang antrean.` }, queued(run))
}

function queued(run: BfsRun): FrontierEntry[] {
  return run.queue.map(node => ({ node, priority: run.trace.distance(node) }))
}
