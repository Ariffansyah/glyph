import { computed, ref, watch, type Ref } from 'vue'
import type { StepSnapshot } from '#shared/types/step'
import { usePlaybackTimer } from './usePlaybackTimer'

const BASE_DELAY = 900

export function useSimulation<TFrame>(steps: Readonly<Ref<readonly StepSnapshot<TFrame>[]>>) {
  const index = ref(0)
  const speed = ref(1)
  const lastIndex = computed(() => Math.max(steps.value.length - 1, 0))
  const current = computed(() => steps.value[index.value])
  const timer = usePlaybackTimer(advance, computed(() => BASE_DELAY / speed.value))

  function moveTo(target: number): void {
    index.value = Math.min(Math.max(target, 0), lastIndex.value)
  }

  function advance(): void {
    moveTo(index.value + 1)
    if (index.value === lastIndex.value) timer.stop()
  }

  function seek(target: number): void {
    timer.stop()
    moveTo(target)
  }

  function toggle(): void {
    if (timer.running.value) return timer.stop()
    if (index.value === lastIndex.value) moveTo(0)
    timer.start()
  }

  watch(steps, () => seek(0))

  return {
    index,
    speed,
    current,
    playing: timer.running,
    seek,
    toggle,
    forward: () => seek(index.value + 1),
    back: () => seek(index.value - 1),
    reset: () => seek(0),
  }
}
