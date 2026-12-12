import { computed, ref } from 'vue'
import { allowedMistakes, buildTrace, gradeTrace, normalizeAnswer, type TraceModel } from '#shared/trace/buildTrace'
import type { Topic } from '#shared/types/topic'
import { useAttempt } from './useAttempt'

export type TracePhase = 'ask' | 'retry' | 'correct' | 'revealed'

export function useTrace(topic: Topic) {
  const { seed, outcome, settle, reseed } = useAttempt('trace', topic)
  const cursor = ref(0)
  const firsts = ref<string[]>([])
  const phase = ref<TracePhase>('ask')

  const trace = computed(() => buildTrace(topic, seed.value))
  const task = computed(() => trace.value.tasks[cursor.value])
  const resolved = computed(() => phase.value === 'correct' || phase.value === 'revealed')
  const position = computed(() => (task.value ? task.value.step - (resolved.value ? 0 : 1) : trace.value.model.steps.length - 1))
  const note = computed(() => trace.value.model.steps[task.value?.step ?? 0]?.note ?? '')
  const mistakes = computed(() => gradeTrace(trace.value, firsts.value).mistakes)
  const pickable = computed(() => !resolved.value && (task.value?.options ?? []).some(option => namesOf(trace.value.model).includes(option)))
  const allowed = computed(() => allowedMistakes(trace.value.tasks.length))

  function submit(raw: string): void {
    const current = task.value
    if (!current || resolved.value) return
    const value = normalizeAnswer(raw)
    if (firsts.value.length === cursor.value) firsts.value = [...firsts.value, value]
    phase.value = nextPhase(phase.value, value === current.answer)
  }

  async function next(): Promise<void> {
    if (cursor.value < trace.value.tasks.length - 1) {
      cursor.value += 1
      phase.value = 'ask'
      return
    }
    await settle(attemptOf(trace.value.tasks.length, mistakes.value, allowed.value), firsts.value)
  }

  function restart(): void {
    reseed()
    cursor.value = 0
    firsts.value = []
    phase.value = 'ask'
  }

  return { trace, task, cursor, phase, position, note, mistakes, allowed, pickable, outcome, submit, next, restart }
}

function attemptOf(total: number, mistakes: number, allowed: number) {
  return {
    score: total - mistakes,
    total,
    passed: mistakes <= allowed,
    failNote: `Belum lulus. Kesalahan maksimal ${allowed}, kamu membuat ${mistakes}.`,
  }
}

function namesOf(model: TraceModel): readonly string[] {
  return model.kind === 'graph' ? model.graph.nodes : model.dfa.states
}

function nextPhase(phase: TracePhase, correct: boolean): TracePhase {
  if (correct) return 'correct'
  return phase === 'ask' ? 'retry' : 'revealed'
}
