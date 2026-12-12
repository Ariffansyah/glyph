import { computed } from 'vue'
import type { Progress } from '#shared/types/course'
import { useFetch, useUserSession } from '#imports'
import { useXpToast } from './useXpToast'

const EMPTY_PROGRESS: Progress = { items: [], xp: 0 }

export function useProgress() {
  const { loggedIn } = useUserSession()
  const { data, refresh } = useFetch<Progress>('/api/progress', { key: 'progress', default: () => EMPTY_PROGRESS, watch: [loggedIn] })
  const completed = computed(() => new Set(data.value.items))
  const { celebrate } = useXpToast()

  async function claim<TResult extends { gained: number }>(path: string, body: Record<string, unknown>): Promise<TResult> {
    const result = await $fetch<TResult>(path, { method: 'POST', body })
    await refresh()
    if (result.gained > 0) celebrate(result.gained)
    return result
  }

  return { progress: data, completed, loggedIn, claim }
}
