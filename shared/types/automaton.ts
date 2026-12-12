import type { StepSnapshot } from './step'

export interface DfaTransition {
  readonly from: string
  readonly symbol: string
  readonly to: string
}

export interface Dfa {
  readonly states: readonly string[]
  readonly alphabet: readonly string[]
  readonly start: string
  readonly accepting: readonly string[]
  readonly transitions: readonly DfaTransition[]
}

export type DfaStatus = 'reading' | 'accepted' | 'rejected'

export interface AutomatonFrame {
  readonly state: string
  readonly head: number
  readonly transition: DfaTransition | null
  readonly status: DfaStatus
}

export type AutomatonStep = StepSnapshot<AutomatonFrame>
