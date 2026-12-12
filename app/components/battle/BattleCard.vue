<script setup lang="ts">
import { NuxtLink } from '#components'
import { isSolved } from '#shared/battles/evaluate'
import { tracksByTopic } from '#shared/course/catalog'
import type { Battle, BattleStats, DfaBattle } from '#shared/types/battle'
import { battleSample, difficultyTones, sizeUnit } from '~/utils/battleView'
import { trackSprites } from '~/utils/pixelSprites'
import PixelSprite from '~/components/ui/PixelSprite.vue'
import WordGrid from './WordGrid.vue'

const props = defineProps<{ battle: Battle, stats?: BattleStats }>()

const PREVIEW_SIZE = 9

const preview = props.battle.kind === 'dfa' ? previewOf(props.battle) : null

function previewOf(battle: DfaBattle) {
  const words = battleSample(battle).slice(0, PREVIEW_SIZE)
  return { words, verdicts: words.map(word => battle.accepts(word)) }
}
</script>

<template>
  <NuxtLink :to="`/battle/${battle.id}`" class="group panel flex h-full flex-col gap-4 transition-colors hover:border-pink/60 focus-visible:border-pink/60">
    <div v-if="preview" class="flex aspect-[18/11] w-full max-w-[216px] items-center rounded-sm bg-canvas p-3" aria-hidden="true">
      <WordGrid :words="preview.words" :verdicts="preview.verdicts" class="w-full" />
    </div>
    <PixelSprite v-else :sprite="trackSprites[battle.topic]" class="w-full max-w-[216px]" />
    <div class="flex flex-col gap-1">
      <p class="text-xs font-semibold">
        <span :class="difficultyTones[battle.difficulty]">{{ battle.difficulty }}</span>
        <span class="text-mute"> · {{ tracksByTopic[battle.topic].label }} · par {{ battle.par }} {{ sizeUnit(battle) }}</span>
      </p>
      <h3 class="text-lg leading-snug font-semibold text-ink transition-colors group-hover:text-pink">
        {{ battle.title }}
      </h3>
    </div>
    <p class="text-sm leading-6 text-mute">
      {{ battle.goal }}
    </p>
    <p v-if="stats" class="mt-auto flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-mute">
      <span>{{ stats.players }} pemain</span>
      <span>Tertinggi {{ stats.top ?? '–' }}</span>
      <span v-if="stats.best !== null" :class="isSolved(stats.best) ? 'text-ok' : 'text-blush'">Skormu {{ stats.best }}</span>
    </p>
  </NuxtLink>
</template>
