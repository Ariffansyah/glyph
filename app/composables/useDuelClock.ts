import { computed, onBeforeUnmount, onMounted, ref, type Ref, watch } from 'vue'
import type { DuelPhase, DuelState } from '#shared/types/duel'

const TICK_MS = 250

export function useDuelClock(state: Readonly<Ref<DuelState>>) {
  const offset = ref(state.value.now - Date.now())
  const tick = ref(Date.now())
  watch(() => state.value.now, (now) => {
    offset.value = now - Date.now()
  })

  const clock = computed(() => tick.value + offset.value)
  const phase = computed(() => shownPhase(state.value, clock.value))
  const secondsLeft = computed(() => {
    const deadline = phase.value === 'countdown' ? state.value.startsAt : state.value.endsAt
    return deadline === null ? 0 : Math.max(0, Math.ceil((deadline - clock.value) / 1000))
  })

  let timer: ReturnType<typeof setInterval> | undefined
  onMounted(() => {
    timer = setInterval(() => (tick.value = Date.now()), TICK_MS)
  })
  onBeforeUnmount(() => clearInterval(timer))

  return { phase, secondsLeft }
}

// The server flips phases on its next sync; this keeps the countdown and timer exact in between.
function shownPhase(state: DuelState, clock: number): DuelPhase {
  if (state.phase === 'countdown' && state.startsAt !== null && clock >= state.startsAt) return 'live'
  if (state.phase === 'live' && state.endsAt !== null && clock >= state.endsAt) return 'finished'
  return state.phase
}
