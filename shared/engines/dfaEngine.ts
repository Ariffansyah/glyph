import type { AutomatonFrame, AutomatonStep, Dfa } from '../types/automaton'
import type { StepKind } from '../types/step'
import { createRecorder } from './recorder'

type Capture = (kind: StepKind, label: string, note: string, frame: AutomatonFrame) => void

const VERDICTS = {
  accepted: { kind: 'accept', label: 'Diterima', status: 'accepted', phrase: 'merupakan' },
  rejected: { kind: 'reject', label: 'Ditolak', status: 'rejected', phrase: 'bukan' },
} as const

export function dfaEngine(dfa: Dfa, word: string): readonly AutomatonStep[] {
  const symbols = [...word]
  const { steps, record } = createRecorder<AutomatonFrame>()
  const capture: Capture = (kind, label, note, frame) => record({ kind, label, note, frame, metrics: metricsOf(frame, symbols.length) })

  const opening = symbols.length > 0 ? `Head berada di simbol pertama dari "${word}".` : 'String kosong (ε): langsung periksa state awal.'
  capture('init', `Mulai di ${dfa.start}`, opening, { state: dfa.start, head: 0, transition: null, status: 'reading' })
  const state = readSymbols(dfa, symbols, capture)
  if (state !== null) concludeAt(dfa, state, symbols.length, capture)
  return steps
}

function readSymbols(dfa: Dfa, symbols: readonly string[], capture: Capture): string | null {
  let state = dfa.start
  for (const [head, symbol] of symbols.entries()) {
    const transition = dfa.transitions.find(move => move.from === state && move.symbol === symbol)
    if (!transition) {
      capture('reject', 'Tidak ada transisi', `δ(${state}, ${symbol}) tidak didefinisikan, jadi string ditolak.`, { state, head, transition: null, status: 'rejected' })
      return null
    }
    state = transition.to
    capture('update', `Baca "${symbol}"`, `δ(${transition.from}, ${symbol}) = ${state}. Head maju ke simbol berikutnya.`, { state, head: head + 1, transition, status: 'reading' })
  }
  return state
}

function concludeAt(dfa: Dfa, state: string, head: number, capture: Capture): void {
  const verdict = dfa.accepting.includes(state) ? VERDICTS.accepted : VERDICTS.rejected
  capture(verdict.kind, verdict.label, `Input habis di ${state}, yang ${verdict.phrase} state penerima.`, { state, head, transition: null, status: verdict.status })
}

function metricsOf(frame: AutomatonFrame, length: number) {
  return [
    { label: 'Dibaca', value: `${frame.head}/${length}` },
    { label: 'State', value: frame.state },
    { label: 'Sisa', value: String(length - frame.head) },
  ]
}
