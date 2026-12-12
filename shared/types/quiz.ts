import type { AutomatonFrame, Dfa } from './automaton'
import type { Graph, GraphFrame } from './graph'

export type QuizFigure =
  | { readonly kind: 'graph', readonly graph: Graph, readonly frame: GraphFrame, readonly weighted: boolean }
  | { readonly kind: 'automaton', readonly dfa: Dfa, readonly frame: AutomatonFrame }

export interface QuizQuestion {
  readonly prompt: string
  readonly choices: readonly string[]
  readonly answer: number
  readonly explanation: string
  readonly figure: QuizFigure
}
