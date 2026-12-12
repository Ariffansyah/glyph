<script setup lang="ts">
import { battleTotal } from '#shared/battles/evaluate'
import type { DfaBattle } from '#shared/types/battle'
import { battleSample } from '~/utils/battleView'
import WordGrid from './WordGrid.vue'

const props = defineProps<{ battle: DfaBattle }>()

const words = battleSample(props.battle)
const expected = words.map(word => props.battle.accepts(word))
const symbols = Object.entries(props.battle.symbols).map(([symbol, meaning]) => `${symbol} = ${meaning}`).join(' · ')
const total = battleTotal(props.battle)
</script>

<template>
  <div class="flex flex-col gap-4">
    <p class="font-mono text-xs text-blush">
      {{ symbols }}
    </p>
    <WordGrid :words :verdicts="expected" />
    <p class="text-xs leading-5 text-mute">
      Hijau berarti diterima. Grid ini hanya contoh: penilaian memakai semua {{ total }} string sampai panjang {{ battle.maxLength }}.
    </p>
  </div>
</template>
