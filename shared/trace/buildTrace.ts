import { dfaEngine } from '../engines/dfaEngine'
import { graphAlgorithms } from '../engines/graphAlgorithms'
import { randomDfa, randomGraph, randomWord } from '../generators/randomModels'
import type { AutomatonStep, Dfa } from '../types/automaton'
import type { Graph, GraphAlgorithm, GraphStep } from '../types/graph'
import type { Topic } from '../types/topic'
import { createRandom } from '../utils/random'
import { automatonTasks, graphTasks, type TraceTask } from './traceTasks'

export type TraceModel =
  | { readonly kind: 'graph', readonly algorithm: GraphAlgorithm, readonly graph: Graph, readonly steps: readonly GraphStep[] }
  | { readonly kind: 'automaton', readonly dfa: Dfa, readonly word: string, readonly steps: readonly AutomatonStep[] }

interface Trace {
  readonly model: TraceModel
  readonly tasks: readonly TraceTask[]
}

const START = 'A'

export function buildTrace(topic: Topic, seed: number): Trace {
  const random = createRandom(seed)
  if (topic === 'dfa') {
    const dfa = randomDfa(random, 3)
    const word = randomWord(random, 5)
    const steps = dfaEngine(dfa, word)
    return { model: { kind: 'automaton', dfa, word, steps }, tasks: automatonTasks(dfa, word, steps) }
  }
  const { engine, weighted } = graphAlgorithms[topic]
  const graph = randomGraph(random, 5, weighted ? 9 : 1)
  const steps = engine(graph, START)
  return { model: { kind: 'graph', algorithm: topic, graph, steps }, tasks: graphTasks(topic, graph, steps) }
}

export function normalizeAnswer(value: string): string {
  const trimmed = value.trim()
  return /^\d+$/.test(trimmed) ? String(Number(trimmed)) : trimmed
}

export function allowedMistakes(total: number): number {
  return Math.floor(total / 5)
}

export function gradeTrace(trace: Trace, answers: readonly string[]) {
  const mistakes = answers.filter((answer, index) => normalizeAnswer(answer) !== trace.tasks[index]?.answer).length
  return { mistakes, passed: mistakes <= allowedMistakes(trace.tasks.length) }
}
