import { dfaEngine } from '../engines/dfaEngine'
import { randomDfa, randomWord } from '../generators/randomModels'
import type { AutomatonStep, Dfa } from '../types/automaton'
import type { QuizQuestion } from '../types/quiz'
import { pickOne, type Random, randomInt } from '../utils/random'
import { withChoices } from './choices'

interface DfaRun {
  readonly dfa: Dfa
  readonly word: string
  readonly steps: readonly AutomatonStep[]
  readonly finalState: string
  readonly accepted: boolean
}

const VERDICTS = ['Diterima', 'Ditolak']

export function dfaVerdictQuestion(random: Random): QuizQuestion {
  const run = runDfa(random)
  const verdict = run.accepted ? 'Diterima' : 'Ditolak'
  const relation = run.accepted ? 'adalah' : 'bukan'
  return {
    prompt: `Apakah DFA ini menerima string "${run.word}"?`,
    ...withChoices(random, verdict, VERDICTS),
    explanation: `Jejak: ${traceOf(run)}. State akhir ${run.finalState} ${relation} state penerima.`,
    figure: figureOf(run),
  }
}

export function dfaStateQuestion(random: Random): QuizQuestion {
  const run = runDfa(random)
  return {
    prompt: `Setelah membaca "${run.word}", DFA berada di state mana?`,
    ...withChoices(random, run.finalState, run.dfa.states),
    explanation: `Jejak: ${traceOf(run)}.`,
    figure: figureOf(run),
  }
}

export function dfaStepQuestion(random: Random): QuizQuestion {
  const run = runDfa(random)
  const move = pickOne(random, run.dfa.transitions)
  return {
    prompt: `DFA berada di ${move.from} dan membaca "${move.symbol}". Ke state mana DFA berpindah?`,
    ...withChoices(random, move.to, run.dfa.states),
    explanation: `δ(${move.from}, ${move.symbol}) = ${move.to}. Ikuti panah berlabel ${move.symbol} yang keluar dari ${move.from}.`,
    figure: figureOf(run),
  }
}

function runDfa(random: Random): DfaRun {
  const dfa = randomDfa(random, 3)
  const word = randomWord(random, randomInt(random, 3, 6))
  const steps = dfaEngine(dfa, word)
  const last = steps.at(-1)
  if (!last) throw new Error('Langkah tidak ditemukan.')
  return { dfa, word, steps, finalState: last.frame.state, accepted: last.kind === 'accept' }
}

function traceOf(run: DfaRun): string {
  const moves = run.steps.flatMap(step => (step.frame.transition ? [` -${step.frame.transition.symbol}→ ${step.frame.state}`] : []))
  return `${run.dfa.start}${moves.join('')}`
}

function figureOf(run: DfaRun) {
  const first = run.steps[0]
  if (!first) throw new Error('Langkah tidak ditemukan.')
  return { kind: 'automaton', dfa: run.dfa, frame: first.frame } as const
}
