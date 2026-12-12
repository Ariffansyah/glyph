import { ref } from 'vue'
import type { Topic } from '#shared/types/topic'
import { randomSeed } from '#shared/utils/random'
import { useState } from '#imports'
import { type Attempt, type Outcome, settleOutcome } from '~/utils/outcome'
import { useProgress } from './useProgress'

export function useAttempt(kind: 'quiz' | 'trace', topic: Topic) {
  const seed = useState(`${kind}-seed-${topic}`, randomSeed)
  const outcome = ref<Outcome | null>(null)
  const { loggedIn, claim } = useProgress()

  async function settle(attempt: Attempt, answers: readonly (string | number)[]): Promise<void> {
    const save = () => claim(`/api/progress/${kind}`, { topic, seed: seed.value, answers })
    outcome.value = await settleOutcome(attempt, loggedIn.value, save)
  }

  function reseed(): void {
    seed.value = randomSeed()
    outcome.value = null
  }

  return { seed, outcome, settle, reseed }
}
