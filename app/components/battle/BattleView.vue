<script setup lang="ts">
import { NuxtLink } from '#components'
import { tracksByTopic } from '#shared/course/catalog'
import type { Battle } from '#shared/types/battle'
import { useBattle } from '~/composables/useBattle'
import { difficultyTones, sizeUnit } from '~/utils/battleView'
import TrailNav from '~/components/layout/TrailNav.vue'
import BattleScoreboard from './BattleScoreboard.vue'
import BattleWorkbench from './BattleWorkbench.vue'

const props = defineProps<{ battle: Battle }>()

const { source, result, ready, board, loggedIn, pending, failed, message, submit } = useBattle(props.battle)
const { label } = tracksByTopic[props.battle.topic]

function send(): void {
  if (ready.value && loggedIn.value && !pending.value) void submit()
}
</script>

<template>
  <div class="flex flex-col gap-8">
    <header class="flex max-w-3xl flex-col gap-3">
      <TrailNav :trail="[{ label: 'Battle', to: '/battle' }, { label: `Latihan ${label}` }]" />
      <h1 class="heading-xl">
        {{ battle.title }}
      </h1>
      <p class="leading-7 text-mute">
        {{ battle.brief[0] }}
      </p>
      <p class="text-sm">
        <span :class="difficultyTones[battle.difficulty]">{{ battle.difficulty }}</span>
        <span class="text-blush"> · {{ label }} · par {{ battle.par }} {{ sizeUnit(battle) }}</span>
      </p>
    </header>
    <BattleWorkbench v-model="source" :battle :result @submit="send">
      <template #actions>
        <div v-if="loggedIn" class="flex flex-col gap-2">
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" class="control control-primary" :disabled="!ready || pending" @click="send">
              {{ pending ? 'Mengirim…' : 'Kirim skor' }}
            </button>
            <button v-if="board?.mine" type="button" class="control" @click="source = board.mine.source">
              Muat kiriman terbaikmu
            </button>
          </div>
          <p class="text-xs text-mute">
            Ctrl + Enter juga mengirim. Hanya skor terbaikmu yang disimpan.
          </p>
          <p v-if="message" role="status" class="text-sm font-semibold" :class="failed ? 'text-bad' : 'text-ok'">
            {{ message }}
          </p>
        </div>
        <p v-else class="text-sm leading-6 text-mute">
          <NuxtLink to="/masuk" class="link">
            Masuk
          </NuxtLink>
          untuk mengirim skor ke papan skor. Pratinjau tetap jalan tanpa akun.
        </p>
      </template>
      <div class="panel">
        <BattleScoreboard :battle :board />
      </div>
    </BattleWorkbench>
  </div>
</template>
