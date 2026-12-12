<script setup lang="ts">
import { computed } from 'vue'
import { NuxtLink } from '#components'
import { battleTotal } from '#shared/battles/evaluate'
import { DUEL_MS } from '#shared/duels/rules'
import type { DuelState } from '#shared/types/duel'
import { useDuel } from '~/composables/useDuel'
import BattleWorkbench from '~/components/battle/BattleWorkbench.vue'
import TrailNav from '~/components/layout/TrailNav.vue'
import DuelBar from './DuelBar.vue'
import DuelResult from './DuelResult.vue'
import DuelWaiting from './DuelWaiting.vue'

const props = defineProps<{ initial: DuelState }>()

const { state, phase, battle, result, source, secondsLeft, progress, ready, offline, pending, failed, message, submit, join, rematch, cancel } = useDuel(props.initial)
const total = computed(() => (battle.value ? battleTotal(battle.value) : 1))
const minutes = computed(() => (battle.value ? DUEL_MS[battle.value.difficulty] / 60_000 : 0))

function send(): void {
  if (ready.value && !pending.value) void submit()
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <header class="flex flex-col gap-2">
      <TrailNav :trail="[{ label: 'Battle', to: '/battle' }, { label: `Duel ${state.code}` }]" />
      <h1 class="heading-xl">
        {{ battle && phase !== 'countdown' ? battle.title : 'Duel langsung' }}
      </h1>
      <p v-if="battle && phase !== 'countdown'" class="max-w-3xl leading-7 text-mute">
        {{ battle.brief[0] }}
      </p>
    </header>

    <p v-if="offline" role="alert" class="rounded-md border border-bad/60 bg-bad/10 p-3 text-sm text-ink">
      Koneksi ke server terputus. Mencoba lagi…
    </p>

    <DuelWaiting v-if="phase === 'waiting'" :state :pending @cancel="cancel" @join="join" />

    <section v-else-if="phase === 'expired'" class="panel flex flex-col items-start gap-3">
      <h2 class="heading-lg">
        Room ini sudah tidak aktif
      </h2>
      <p class="leading-7 text-mute">
        Pembuat room sudah meninggalkan halaman sebelum ada lawan yang bergabung.
      </p>
      <NuxtLink to="/battle" class="control control-primary">
        Kembali ke lobby
      </NuxtLink>
    </section>

    <template v-else>
      <DuelBar :state :phase :seconds-left :total :my-progress="progress" />

      <section v-if="phase === 'countdown'" class="panel flex flex-col items-center gap-3 py-14 text-center" aria-live="assertive">
        <p class="text-sm text-mute">
          Bersiap! Battle dimulai dalam
        </p>
        <p :key="secondsLeft" class="glyph-pop font-pixel text-7xl text-pink">
          {{ secondsLeft }}
        </p>
        <p v-if="battle" class="text-sm text-mute">
          {{ battle.difficulty }} · {{ minutes }} menit
        </p>
      </section>

      <DuelResult v-if="phase === 'finished'" :state :battle :pending @rematch="rematch" />

      <BattleWorkbench v-if="phase !== 'countdown' && battle && result" v-model="source" :battle :result :locked="phase === 'finished'" @submit="send">
        <template #actions>
          <div v-if="state.role !== 'spectator'" class="flex flex-col gap-2">
            <button type="button" class="control control-primary self-start" :disabled="!ready || pending" @click="send">
              {{ pending ? 'Mengirim…' : 'Kirim' }}
            </button>
            <p class="text-xs leading-5 text-mute">
              Ctrl + Enter juga mengirim. Hanya kiriman yang dinilai server yang dihitung. Lawanmu melihat skormu, bukan rancanganmu.
            </p>
            <p v-if="message" role="status" class="text-sm font-semibold" :class="failed ? 'text-bad' : 'text-ok'">
              {{ message }}
            </p>
          </div>
          <p v-else class="text-sm leading-6 text-mute">
            Kamu menonton duel ini. Pratinjau di sini hanya untukmu.
          </p>
        </template>
      </BattleWorkbench>
    </template>
  </div>
</template>
