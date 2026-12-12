import { computed, ref } from 'vue'
import { buildQuiz, QUIZ_PASS_SCORE } from '#shared/quiz/buildQuiz'
import type { QuizQuestion } from '#shared/types/quiz'
import type { Topic } from '#shared/types/topic'
import { useAttempt } from './useAttempt'

export function useQuiz(topic: Topic) {
  const { seed, outcome, settle, reseed } = useAttempt('quiz', topic)
  const index = ref(0)
  const picks = ref<number[]>([])

  const questions = computed(() => buildQuiz(topic, seed.value))
  const current = computed(() => questions.value[index.value])
  const picked = computed(() => picks.value[index.value])
  const score = computed(() => questions.value.filter((question, position) => question.answer === picks.value[position]).length)
  const marks = computed(() => marksOf(questions.value, picks.value, index.value))

  function pick(choice: number): void {
    if (picked.value === undefined) picks.value = [...picks.value, choice]
  }

  async function next(): Promise<void> {
    if (index.value < questions.value.length - 1) {
      index.value += 1
      return
    }
    const failNote = `Belum lulus. Butuh minimal ${QUIZ_PASS_SCORE} jawaban benar.`
    await settle({ score: score.value, total: questions.value.length, passed: score.value >= QUIZ_PASS_SCORE, failNote }, picks.value)
  }

  function restart(): void {
    reseed()
    index.value = 0
    picks.value = []
  }

  return { questions, current, index, picked, marks, outcome, pick, next, restart }
}

function marksOf(questions: readonly QuizQuestion[], picks: readonly number[], current: number) {
  return questions.map((question, position) => ({
    number: position + 1,
    state: markOf(question.answer, picks[position], position === current),
  }))
}

function markOf(answer: number, pick: number | undefined, isCurrent: boolean): string {
  if (pick === undefined) return isCurrent ? 'current' : 'pending'
  return pick === answer ? 'right' : 'wrong'
}
