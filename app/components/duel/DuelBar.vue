<script setup lang="ts">
import { computed } from 'vue'
import type { DuelPhase, DuelState } from '#shared/types/duel'
import DuelSeat from './DuelSeat.vue'

const URGENT_SECONDS = 30
const LABELS: Readonly<Partial<Record<DuelPhase, string>>> = { countdown: 'Mulai dalam', live: 'Sisa waktu', finished: 'Selesai' }

const props = defineProps<{ state: DuelState, phase: DuelPhase, secondsLeft: number, total: number, myProgress: number }>()

const seats = computed(() => [...props.state.players].sort((left, right) => Number(right.you) - Number(left.you)))
const clock = computed(() => `${Math.floor(props.secondsLeft / 60)}:${String(props.secondsLeft % 60).padStart(2, '0')}`)
const urgent = computed(() => props.phase === 'live' && props.secondsLeft <= URGENT_SECONDS)
</script>

<template>
  <section class="panel grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]" aria-label="Papan duel">
    <DuelSeat v-if="seats[0]" :player="seats[0]" :total :progress="seats[0].you ? myProgress : seats[0].progress" />
    <div class="flex flex-col items-center gap-1 text-center" role="timer" aria-live="off">
      <p class="text-xs font-semibold text-mute">
        {{ LABELS[phase] }}
      </p>
      <p class="font-pixel text-4xl tabular-nums" :class="urgent ? 'text-bad' : 'text-ink'">
        {{ phase === 'finished' ? '0:00' : clock }}
      </p>
      <p class="font-pixel text-sm text-line-strong">
        VS
      </p>
    </div>
    <DuelSeat v-if="seats[1]" :player="seats[1]" :total :progress="seats[1].you ? myProgress : seats[1].progress" end />
  </section>
</template>
