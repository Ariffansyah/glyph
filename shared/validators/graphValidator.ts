import type { Graph, GraphEdge } from '../types/graph'
import type { ParseResult } from '../types/result'
import { NAME_PATTERN, type NumberedValue, parseLines } from './lines'
import { fail, failedChecks, succeed } from './result'

const MAX_NODES = 10
const EDGE_LINE = new RegExp(`^${NAME_PATTERN} ${NAME_PATTERN}( [1-9]\\d?)?$`)
const EMPTY_GRAPH = 'Tulis minimal satu sisi, misalnya "A B 4".'
const EDGE_FORMAT = 'tulis "asal tujuan bobot", misalnya "A B 4". Nama simpul diawali huruf (maksimal 4 karakter), bobot 1 sampai 99.'

export function parseGraph(source: string): ParseResult<Graph> {
  const parsed = parseLines(source, parseEdge, EMPTY_GRAPH)
  if (!parsed.ok) return parsed

  const edges = parsed.value.map(({ value }) => value)
  const nodes = [...new Set(edges.flatMap(({ from, to }) => [from, to]))]
  const errors = [
    ...duplicateEdges(parsed.value),
    ...failedChecks([[nodes.length > MAX_NODES, `Graf maksimal ${MAX_NODES} simpul agar tetap terbaca (sekarang ${nodes.length}).`]]),
  ]
  if (errors.length > 0) return fail(errors)

  return succeed({ nodes, edges })
}

function parseEdge(text: string): ParseResult<GraphEdge> {
  if (!EDGE_LINE.test(text)) return fail([EDGE_FORMAT])

  const edge = toEdge(text.split(' '))
  if (edge.from === edge.to) return fail([`${edge.from} tidak boleh terhubung ke dirinya sendiri.`])

  return succeed(edge)
}

function toEdge([from = '', to = '', weight = '1']: readonly string[]): GraphEdge {
  return { from, to, weight: Number(weight) }
}

function duplicateEdges(edges: readonly NumberedValue<GraphEdge>[]): string[] {
  const seen = new Set<string>()
  return edges.flatMap(({ line, value }) => {
    const pair = [value.from, value.to].sort().join(' ')
    if (seen.has(pair)) return [`Baris ${line}: sisi ${pair} sudah ditulis sebelumnya.`]
    seen.add(pair)
    return []
  })
}
