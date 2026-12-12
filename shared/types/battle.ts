import type { Dfa } from './automaton'
import type { Graph, GraphAlgorithm } from './graph'
import type { Place } from './studyCase'

export type Difficulty = 'Mudah' | 'Sedang' | 'Sulit'

interface BattleBase {
  readonly id: string
  readonly title: string
  readonly difficulty: Difficulty
  readonly brief: readonly string[]
  readonly goal: string
  readonly par: number
}

export interface GraphBattle extends BattleBase {
  readonly kind: 'graph'
  readonly topic: GraphAlgorithm
  readonly places: Readonly<Record<string, Place>>
  readonly start: string
  readonly order: readonly string[]
  readonly values: Readonly<Record<string, number>>
  readonly valueLabel: string
}

export interface DfaBattle extends BattleBase {
  readonly kind: 'dfa'
  readonly topic: 'dfa'
  readonly alphabet: readonly string[]
  readonly symbols: Readonly<Record<string, string>>
  readonly maxLength: number
  readonly accepts: (word: string) => boolean
}

export type Battle = GraphBattle | DfaBattle

interface Tally {
  readonly errors: readonly string[]
  readonly matched: number
  readonly total: number
  readonly size: number
  readonly score: number
}

export interface GraphBattleResult extends Tally {
  readonly kind: 'graph'
  readonly graph: Graph | null
  readonly order: readonly string[]
  readonly values: Readonly<Record<string, number>>
  readonly parents: Readonly<Record<string, string>>
  readonly hits: readonly string[]
}

export interface DfaBattleResult extends Tally {
  readonly kind: 'dfa'
  readonly dfa: Dfa | null
  readonly verdicts: readonly boolean[]
}

export type BattleResult = GraphBattleResult | DfaBattleResult

export interface BattleStats {
  readonly players: number
  readonly top: number | null
  readonly best: number | null
}

export interface BattleEntry {
  readonly rank: number
  readonly username: string
  readonly score: number
  readonly matched: number
  readonly size: number
  readonly source: string | null
}

export interface BattleStanding {
  readonly rank: number
  readonly score: number
  readonly matched: number
  readonly size: number
  readonly source: string
}

export interface BattleBoard {
  readonly players: number
  readonly top: readonly BattleEntry[]
  readonly mine: BattleStanding | null
}

export interface BattleSubmission {
  readonly score: number
  readonly matched: number
  readonly total: number
  readonly size: number
  readonly best: BattleStanding | null
  readonly gained: number
}
