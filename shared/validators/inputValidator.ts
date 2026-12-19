import type { Dfa, DfaTransition } from '../types/automaton'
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

type DfaLine =
  | { readonly kind: 'start' | 'accept', readonly states: readonly string[] }
  | { readonly kind: 'move', readonly transition: DfaTransition }

const MAX_STATES = 8
const MAX_WORD = 20
const START_LINE = new RegExp(`^start ${NAME_PATTERN}$`)
const ACCEPT_LINE = new RegExp(`^accept( ${NAME_PATTERN})+$`)
const MOVE_LINE = new RegExp(`^${NAME_PATTERN} \\S ${NAME_PATTERN}$`, 'u')
const EMPTY_DFA = 'Tulis definisi DFA: baris "start", baris "accept", lalu transisi seperti "q0 a q1".'
const LINE_FORMAT = 'tidak dikenali. Gunakan "start q0", "accept q1 q2", atau "q0 a q1" (asal, satu simbol, tujuan).'

export function parseDfa(source: string): ParseResult<Dfa> {
  const parsed = parseLines(source, parseDfaLine, EMPTY_DFA)
  if (!parsed.ok) return parsed

  const starts = statesDeclaredAs('start', parsed.value)
  const accepting = statesDeclaredAs('accept', parsed.value)
  const transitions = parsed.value.flatMap(({ value }) => (value.kind === 'move' ? [value.transition] : []))
  const states = [...new Set([...starts, ...accepting, ...transitions.flatMap(({ from, to }) => [from, to])])]
  const errors = [
    ...failedChecks([
      [starts.length !== 1, 'Tentukan tepat satu state awal, misalnya "start q0".'],
      [accepting.length === 0, 'Tentukan state penerima, misalnya "accept q2".'],
      [transitions.length === 0, 'Tambahkan minimal satu transisi, misalnya "q0 a q1".'],
      [states.length > MAX_STATES, `DFA maksimal ${MAX_STATES} state agar tetap terbaca (sekarang ${states.length}).`],
    ]),
    ...nondeterministicMoves(transitions),
  ]
  if (errors.length > 0) return fail(errors)

  const alphabet = [...new Set(transitions.map(({ symbol }) => symbol))].sort()
  return succeed({ states, alphabet, start: starts[0] ?? '', accepting: [...new Set(accepting)], transitions })
}

export function checkWord(dfa: Dfa, word: string): string[] {
  const symbols = [...word]
  const unknown = [...new Set(symbols)].filter(symbol => !dfa.alphabet.includes(symbol))
  return failedChecks([
    [symbols.length > MAX_WORD, `String input maksimal ${MAX_WORD} simbol.`],
    [unknown.length > 0, `Simbol ${unknown.map(symbol => `"${symbol}"`).join(', ')} tidak ada di alfabet {${dfa.alphabet.join(', ')}}.`],
  ])
}

function parseDfaLine(text: string): ParseResult<DfaLine> {
  const tokens = text.split(' ')
  if (START_LINE.test(text)) return succeed({ kind: 'start', states: tokens.slice(1) })
  if (ACCEPT_LINE.test(text)) return succeed({ kind: 'accept', states: tokens.slice(1) })
  if (!MOVE_LINE.test(text)) return fail([LINE_FORMAT])

  return succeed({ kind: 'move', transition: toTransition(tokens) })
}

function toTransition([from = '', symbol = '', to = '']: readonly string[]): DfaTransition {
  return { from, symbol, to }
}

function statesDeclaredAs(kind: 'start' | 'accept', lines: readonly NumberedValue<DfaLine>[]): string[] {
  return lines.flatMap(({ value }) => (value.kind === kind ? value.states : []))
}

function nondeterministicMoves(transitions: readonly DfaTransition[]): string[] {
  const moves = transitions.map(({ from, symbol }) => `${from} ${symbol}`)
  const repeated = new Set(moves.filter((move, index) => moves.indexOf(move) !== index))
  return [...repeated].map(move => {
    const [from, symbol] = move.split(' ')
    return `${from} punya lebih dari satu transisi untuk simbol "${symbol}". DFA hanya boleh satu.`
  })
}
