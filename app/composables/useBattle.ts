import { computed, ref } from 'vue'
import { runBattle } from '#shared/battles/evaluate'
import type { Battle, BattleBoard, BattleSubmission } from '#shared/types/battle'
import { useFetch } from '#imports'
import { useAction } from './useAction'
import { useProgress } from './useProgress'

export function useBattle(battle: Battle) {
  const source = ref('')
  const result = computed(() => runBattle(battle, source.value))
  const ready = computed(() => source.value.trim() !== '' && result.value.errors.length === 0)

  const { loggedIn, claim } = useProgress()
  const { data: board, refresh } = useFetch<BattleBoard>(`/api/battles/${battle.id}`, { key: `battle-${battle.id}`, watch: [loggedIn] })
  const { pending, failed, message, run } = useAction()

  function submit(): Promise<void> {
    return run(async () => {
      const outcome = await claim<BattleSubmission>(`/api/battles/${battle.id}`, { source: source.value })
      await refresh()
      return summaryOf(outcome)
    })
  }

  return { source, result, ready, board, loggedIn, pending, failed, message, submit }
}

function summaryOf({ score, best }: BattleSubmission): string {
  if (!best) return `Skor ${score} tersimpan.`
  if (best.score > score) return `Skor ${score}. Skor terbaikmu tetap ${best.score}, peringkat #${best.rank}.`
  return `Skor ${score} tersimpan. Kamu di peringkat #${best.rank}.`
}
