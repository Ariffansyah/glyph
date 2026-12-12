<script setup lang="ts">
import { computed } from 'vue'
import { NuxtLink } from '#components'
import { MAX_SCORE } from '#shared/battles/evaluate'
import type { Battle } from '#shared/types/battle'
import type { DuelState } from '#shared/types/duel'
import { sizeUnit } from '~/utils/battleView'
import CelebrateMascot from '~/components/ui/CelebrateMascot.vue'

const props = defineProps<{ state: DuelState, battle: Battle | null, pending: boolean }>()
const emit = defineEmits<{ rematch: [] }>()

const HEADLINES = { pending: 'Waktu habis', draw: 'Seri', win: 'Kamu menang!', loss: 'Kamu kalah', watch: 'Duel selesai' } as const

const me = computed(() => props.state.players.find(player => player.you))
const outcome = computed(() => {
  const { phase, winner } = props.state
  if (phase !== 'finished') return 'pending'
  if (winner === null) return 'draw'
  if (!me.value) return 'watch'
  return winner === me.value.username ? 'win' : 'loss'
})
const reason = computed(() => {
  if (outcome.value === 'pending') return 'Menghitung hasil akhir…'
  if (props.state.players.some(player => player.score === MAX_SCORE)) return `Skor sempurna ${MAX_SCORE} mengakhiri duel lebih cepat.`
  if (props.state.winner === null) return 'Skor kalian sama persis, atau belum ada yang mengirim rancangan.'
  return `${props.state.winner} mencetak skor tertinggi. Skor sama dimenangkan yang lebih dulu mengirim.`
})
const unit = computed(() => (props.battle ? sizeUnit(props.battle) : ''))
</script>

<template>
  <section class="panel flex flex-col gap-5" role="status">
    <div class="flex items-center gap-4">
      <CelebrateMascot :key="outcome" :won="outcome === 'win'" />
      <div class="flex flex-col gap-1">
        <p class="text-2xl font-semibold" :class="outcome === 'win' ? 'text-ok' : outcome === 'loss' ? 'text-bad' : 'text-ink'">
          {{ HEADLINES[outcome] }}
        </p>
        <p class="text-sm leading-6 text-mute">
          {{ reason }}
        </p>
      </div>
    </div>
    <div v-if="outcome !== 'pending'" class="grid gap-4 md:grid-cols-2">
      <div v-for="player in state.players" :key="player.username" class="flex flex-col gap-2">
        <p class="subhead" :class="{ 'text-ok': player.username === state.winner }">
          {{ player.username }} · {{ player.score }} poin · ukuran {{ player.size || '–' }} {{ unit }}
        </p>
        <pre v-if="player.source" class="code-block whitespace-pre"><code>{{ player.source }}</code></pre>
        <p v-else class="rounded-md border border-dashed border-line-strong p-4 text-sm text-mute">
          Tidak mengirim rancangan.
        </p>
      </div>
    </div>
    <p v-if="state.rematch" class="text-sm font-semibold text-blush">
      Lawanmu mengajak duel lagi dengan battle baru.
    </p>
    <div class="flex flex-wrap gap-2">
      <button v-if="state.role !== 'spectator' && outcome !== 'pending'" type="button" class="control control-primary" :disabled="pending" @click="emit('rematch')">
        {{ state.rematch ? 'Terima tantangan ulang' : 'Tantang lagi' }}
      </button>
      <NuxtLink to="/battle" class="control">
        Kembali ke lobby
      </NuxtLink>
    </div>
  </section>
</template>
