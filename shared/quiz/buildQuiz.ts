import type { QuizQuestion } from '../types/quiz'
import type { Topic } from '../types/topic'
import { createRandom, type Random } from '../utils/random'
import { dfaStateQuestion, dfaStepQuestion, dfaVerdictQuestion } from './automatonQuestions'
import {
  bfsHopQuestion,
  bfsOrderQuestion,
  bfsParentQuestion,
  dfsDepthQuestion,
  dfsMoveQuestion,
  dfsOrderQuestion,
  dfsParentQuestion,
  dijkstraCostQuestion,
  dijkstraNextQuestion,
  dijkstraRelaxQuestion,
  primNextQuestion,
  primRelaxQuestion,
  primTotalQuestion,
} from './graphQuestions'

type QuestionMaker = (random: Random) => QuizQuestion

export const QUIZ_PASS_SCORE = 4

const QUESTION_SETS: Readonly<Record<Topic, readonly QuestionMaker[]>> = {
  bfs: [bfsHopQuestion, bfsOrderQuestion, bfsParentQuestion, bfsHopQuestion, bfsParentQuestion],
  dfs: [dfsOrderQuestion, dfsMoveQuestion, dfsParentQuestion, dfsDepthQuestion, dfsMoveQuestion],
  dijkstra: [dijkstraCostQuestion, dijkstraNextQuestion, dijkstraRelaxQuestion, dijkstraNextQuestion, dijkstraCostQuestion],
  prim: [primTotalQuestion, primNextQuestion, primRelaxQuestion, primNextQuestion, primTotalQuestion],
  dfa: [dfaStepQuestion, dfaStateQuestion, dfaVerdictQuestion, dfaStateQuestion, dfaVerdictQuestion],
}

export function buildQuiz(topic: Topic, seed: number): QuizQuestion[] {
  const random = createRandom(seed)
  return QUESTION_SETS[topic].map(makeQuestion => makeQuestion(random))
}

export function scoreQuiz(topic: Topic, seed: number, answers: readonly number[]): number {
  return buildQuiz(topic, seed).filter((question, index) => question.answer === answers[index]).length
}
