import type { AutomatonFrame, AutomatonStep, Dfa } from '../types/automaton'
import type { StepSnapshot } from '../types/step'
import { createRecorder } from './recorder'

type Capture = (step: Omit<StepSnapshot<AutomatonFrame>, 'id' | 'metrics'>) => void

const VERDICTS = {
  accepted: { kind: 'accept', label: 'Diterima', status: 'accepted', phrase: 'termasuk' },
  rejected: { kind: 'reject', label: 'Ditolak', status: 'rejected', phrase: 'bukan' },
} as const

export function dfaEngine(dfa: Dfa, word: string): readonly AutomatonStep[] {
  const symbols = [...word]
  const { steps, record } = createRecorder<AutomatonFrame>()
  const capture: Capture = step => record({ ...step, metrics: metricsOf(step.frame, symbols.length) })

  const opening = symbols.length > 0 ? `Head ada di simbol pertama dari "${word}".` : 'Stringnya kosong (ε): langsung cek state awal.'
  capture({ kind: 'init', label: `Mulai di ${dfa.start}`, note: opening, frame: { state: dfa.start, head: 0, transition: null, status: 'reading' } })
  const state = readSymbols(dfa, symbols, capture)
  if (state !== null) concludeAt(dfa, { state, head: symbols.length }, capture)
  return steps
}

function readSymbols(dfa: Dfa, symbols: readonly string[], capture: Capture): string | null {
  let state = dfa.start
  for (const [head, symbol] of symbols.entries()) {
    const transition = dfa.transitions.find(move => move.from === state && move.symbol === symbol)
    if (!transition) {
      capture({ kind: 'reject', label: 'Tidak ada transisi', note: `δ(${state}, ${symbol}) nggak ada, jadi string ditolak.`, frame: { state, head, transition: null, status: 'rejected' } })
      return null
    }
    state = transition.to
    capture({ kind: 'update', label: `Baca "${symbol}"`, note: `δ(${transition.from}, ${symbol}) = ${state}. Head maju ke simbol berikutnya.`, frame: { state, head: head + 1, transition, status: 'reading' } })
  }
  return state
}

function concludeAt(dfa: Dfa, { state, head }: Pick<AutomatonFrame, 'state' | 'head'>, capture: Capture): void {
  const verdict = dfa.accepting.includes(state) ? VERDICTS.accepted : VERDICTS.rejected
  capture({ kind: verdict.kind, label: verdict.label, note: `Input habis di ${state}, yang ${verdict.phrase} state penerima.`, frame: { state, head, transition: null, status: verdict.status } })
}

function metricsOf(frame: AutomatonFrame, length: number) {
  return [
    { label: 'Dibaca', value: `${frame.head}/${length}` },
    { label: 'State', value: frame.state },
    { label: 'Sisa', value: String(length - frame.head) },
  ]
}
