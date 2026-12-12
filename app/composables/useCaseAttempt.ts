import { ref, shallowRef } from 'vue'
import { gradeCase } from '#shared/cases/grade'
import type { CaseVerdict, StudyCase } from '#shared/types/studyCase'
import { settleOutcome } from '~/utils/outcome'
import { useProgress } from './useProgress'

const SOLVED = { score: 1, total: 1, passed: true, failNote: '' } as const

export function useCaseAttempt(studyCase: StudyCase) {
  const { loggedIn, claim } = useProgress()
  const verdict = shallowRef<CaseVerdict | null>(null)
  const note = ref('')
  const pending = ref(false)
  const attempted = ref(false)

  async function check(answer: readonly unknown[]): Promise<void> {
    const current = gradeCase(studyCase, answer)
    verdict.value = current
    attempted.value = true
    note.value = ''
    if (!current.solved) return

    pending.value = true
    const save = () => claim<{ gained: number }>('/api/progress/case', { caseId: studyCase.id, answer })
    const outcome = await settleOutcome(SOLVED, loggedIn.value, save)
    pending.value = false
    if (verdict.value === current) note.value = outcome.note
  }

  function clear(): void {
    verdict.value = null
    note.value = ''
  }

  return { verdict, note, pending, attempted, check, clear }
}
