import { dfaEngine } from '../engines/dfaEngine'
import { graphAlgorithms } from '../engines/graphAlgorithms'
import type { Dfa } from '../types/automaton'
import type { Battle, BattleResult, DfaBattle, DfaBattleResult, GraphBattle, GraphBattleResult } from '../types/battle'
import type { Graph, GraphFrame } from '../types/graph'
import type { ParseResult } from '../types/result'
import { parseDfa } from '../validators/automatonValidator'
import { parseGraph } from '../validators/graphValidator'
import { fail, succeed } from '../validators/result'

export const MAX_SOURCE = 1000
const PARTIAL_CAP = 400
const SOLVED_BASE = 600
const SIZE_BONUS = 400
export const MAX_SCORE = SOLVED_BASE + SIZE_BONUS
const NO_RUN: GraphFrame = { current: null, activeEdge: null, frontier: [], settled: [], distances: {}, parents: {} }

export function battleScore(matched: number, total: number, size: number, par: number): number {
  if (total === 0 || matched < total) return Math.floor((PARTIAL_CAP * matched) / Math.max(total, 1))
  return SOLVED_BASE + Math.round(SIZE_BONUS * Math.min(1, par / size))
}

export function isSolved(score: number): boolean {
  return score >= SOLVED_BASE
}

export function battleWords(battle: DfaBattle): string[] {
  const words = ['']
  let layer = ['']
  for (let length = 1; length <= battle.maxLength; length++) {
    layer = layer.flatMap(word => battle.alphabet.map(symbol => word + symbol))
    words.push(...layer)
  }
  return words
}

export function battleTotal(battle: Battle): number {
  return battle.kind === 'graph' ? Object.keys(battle.places).length : battleWords(battle).length
}

export function runBattle(battle: Battle, source: string): BattleResult {
  const errors = source.length > MAX_SOURCE ? [`Definisi maksimal ${MAX_SOURCE} karakter.`] : []
  const text = errors.length > 0 ? '' : source
  return battle.kind === 'graph' ? runGraphBattle(battle, text, errors) : runDfaBattle(battle, text, errors)
}

function runGraphBattle(battle: GraphBattle, source: string, errors: readonly string[]): GraphBattleResult {
  const empty: GraphBattleResult = { kind: 'graph', graph: null, order: [], values: {}, parents: {}, hits: [], errors, matched: 0, total: battleTotal(battle), size: 0, score: 0 }
  if (source.trim() === '') return empty

  const design = readGraphDesign(battle, source)
  if (!design.ok) return { ...empty, errors: design.errors }

  const graph = design.value
  const { settled: order, distances: values, parents } = finalFrame(battle, graph)
  const hits = graphHits(battle, order, values)
  const size = graph.edges.length
  return { ...empty, graph, order, values, parents, hits, matched: hits.length, size, score: battleScore(hits.length, empty.total, size, battle.par) }
}

function runDfaBattle(battle: DfaBattle, source: string, errors: readonly string[]): DfaBattleResult {
  const empty: DfaBattleResult = { kind: 'dfa', dfa: null, verdicts: [], errors, matched: 0, total: battleTotal(battle), size: 0, score: 0 }
  if (source.trim() === '') return empty

  const design = readDfaDesign(battle, source)
  if (!design.ok) return { ...empty, errors: design.errors }

  const dfa = design.value
  const words = battleWords(battle)
  const verdicts = words.map(word => dfaEngine(dfa, word).at(-1)?.kind === 'accept')
  const matched = words.filter((word, index) => verdicts[index] === battle.accepts(word)).length
  const size = dfa.transitions.length
  return { ...empty, dfa, verdicts, matched, size, score: battleScore(matched, words.length, size, battle.par) }
}

function readGraphDesign(battle: GraphBattle, source: string): ParseResult<Graph> {
  const places = Object.keys(battle.places)
  const parsed = parseGraph(source)
  if (!parsed.ok) return parsed
  const strangers = parsed.value.nodes.filter(node => !places.includes(node))
  if (strangers.length > 0) return fail(strangers.map(node => `${node} bukan titik di peta. Pakai ${places.join(', ')}.`))
  return succeed({ nodes: places, edges: parsed.value.edges })
}

function readDfaDesign(battle: DfaBattle, source: string): ParseResult<Dfa> {
  const parsed = parseDfa(source)
  if (!parsed.ok) return parsed
  const foreign = parsed.value.alphabet.filter(symbol => !battle.alphabet.includes(symbol))
  if (foreign.length > 0) return fail(foreign.map(symbol => `Simbol "${symbol}" tidak dipakai di battle ini. Alfabetnya {${battle.alphabet.join(', ')}}.`))
  return parsed
}

function finalFrame(battle: GraphBattle, graph: Graph): GraphFrame {
  return graphAlgorithms[battle.topic].engine(graph, battle.start).at(-1)?.frame ?? NO_RUN
}

function graphHits(battle: GraphBattle, order: readonly string[], values: Readonly<Record<string, number>>): string[] {
  return Object.keys(battle.places).filter(node =>
    order.indexOf(node) === battle.order.indexOf(node) && (values[node] ?? Infinity) === (battle.values[node] ?? Infinity),
  )
}
