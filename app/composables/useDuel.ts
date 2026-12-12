import { computed, ref, shallowRef, type Ref, type ShallowRef } from 'vue'
import { findBattle } from '#shared/battles/catalog'
import { runBattle } from '#shared/battles/evaluate'
import type { DuelState } from '#shared/types/duel'
import { navigateTo } from '#imports'
import { useAction } from './useAction'
import { useDuelClock } from './useDuelClock'
import { useInterval } from './useInterval'

const SYNC_MS = 1_500

export function useDuel(initial: DuelState) {
  const state = shallowRef(initial)
  const offline = ref(false)
  const source = ref('')
  const { phase, secondsLeft } = useDuelClock(state)

  const battle = computed(() => (state.value.battleId ? findBattle(state.value.battleId) ?? null : null))
  const result = computed(() => (battle.value ? runBattle(battle.value, source.value) : null))
  const progress = computed(() => (result.value ? Math.floor((100 * result.value.matched) / result.value.total) : 0))
  const ready = computed(() => phase.value === 'live' && state.value.role !== 'spectator' && source.value.trim() !== '' && result.value?.errors.length === 0)

  async function sync(): Promise<void> {
    try {
      state.value = await postDuel<DuelState>(state.value.code, 'sync', { progress: progress.value })
      offline.value = false
    }
    catch {
      offline.value = true
    }
  }

  useInterval(sync, SYNC_MS)

  return { state, phase, battle, result, source, secondsLeft, progress, ready, offline, ...useDuelActions(state, source, sync) }
}

function useDuelActions(state: ShallowRef<DuelState>, source: Readonly<Ref<string>>, sync: () => Promise<void>) {
  const { pending, failed, message, run } = useAction()

  const submit = () => run(async () => {
    state.value = await postDuel<DuelState>(state.value.code, 'submit', { source: source.value })
    return `Terkirim. Skor terbaikmu di duel ini ${state.value.players.find(player => player.you)?.score ?? 0}.`
  })
  const join = () => run(async () => {
    await postDuel(state.value.code, 'join')
    await sync()
    return ''
  })
  const rematch = () => run(async () => {
    await navigateTo(`/duel/${(await postDuel<{ code: string }>(state.value.code, 'rematch')).code}`)
    return ''
  })
  const cancel = () => run(async () => {
    await $fetch(`/api/duels/${state.value.code}`, { method: 'DELETE' })
    await navigateTo('/battle')
    return ''
  })

  return { pending, failed, message, submit, join, rematch, cancel }
}

function postDuel<TResult>(code: string, action: string, body: Record<string, unknown> = {}) {
  return $fetch<TResult>(`/api/duels/${code}/${action}`, { method: 'POST', body })
}
