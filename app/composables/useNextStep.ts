import { computed } from 'vue'
import { tracks } from '#shared/course/catalog'
import { trackStatus } from '~/utils/trackSteps'
import { useProgress } from './useProgress'

export function useNextStep() {
  const { completed } = useProgress()
  return computed(() => tracks
    .flatMap(track => trackStatus(track, completed.value).steps.map(step => ({ ...step, track })))
    .find(step => !step.done))
}
