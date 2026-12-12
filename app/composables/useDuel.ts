import { computed, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { findBattle } from '#shared/battles/catalog'
import { runBattle } from '#shared/battles/evaluate'
import type { DuelState } from '#shared/types/duel'
import { navigateTo } from '#imports'
import { useAction } from './useAction'
import { useDuelClock } from './useDuelClock'

const SYNC_MS = 1_500

export function useDuel(initial: DuelState) {
  const state = shallowRef(initial)
  const offline = ref(false)
  const source = ref('')
  const { phase, secondsLeft } = useDuelClock(state)
  const { pending, failed, message, run } = useAction()

  const battle = computed(() => (state.value.battleId ? findBattle(state.value.battleId) ?? null : null))
  const result = computed(() => (battle.value ? runBattle(battle.value, source.value) : null))
  const progress = computed(() => (result.value ? Math.floor((100 * result.value.matched) / result.value.total) : 0))
  const ready = computed(() => phase.value === 'live' && state.value.role !== 'spectator' && source.value.trim() !== '' && result.value?.errors.length === 0)

  const post = <TResult>(action: string, body: Record<string, unknown> = {}) => $fetch<TResult>(`/api/duels/${state.value.code}/${action}`, { method: 'POST', body })

  async function sync(): Promise<void> {
    try {
      state.value = await post<DuelState>('sync', { progress: progress.value })
      offline.value = false
    }
    catch {
      offline.value = true
    }
  }

  const submit = () => run(async () => {
    state.value = await post<DuelState>('submit', { source: source.value })
    return `Terkirim. Skor terbaikmu di duel ini ${state.value.players.find(player => player.you)?.score ?? 0}.`
  })
  const join = () => run(async () => {
    await post('join')
    await sync()
    return ''
  })
  const rematch = () => run(async () => {
    await navigateTo(`/duel/${(await post<{ code: string }>('rematch')).code}`)
    return ''
  })
  const cancel = () => run(async () => {
    await $fetch(`/api/duels/${state.value.code}`, { method: 'DELETE' })
    await navigateTo('/battle')
    return ''
  })

  let timer: ReturnType<typeof setInterval> | undefined
  onMounted(() => {
    timer = setInterval(sync, SYNC_MS)
    void sync()
  })
  onBeforeUnmount(() => clearInterval(timer))

  return { state, phase, battle, result, source, secondsLeft, progress, ready, offline, pending, failed, message, submit, join, rematch, cancel }
}
