<script setup lang="ts">
import type { GraphBattle } from '#shared/types/battle'
import { stepCaptions } from '~/utils/battleView'
import type { NodeTone } from '~/utils/tones'
import CaseMap from '~/components/case/CaseMap.vue'
import OrderStrip from './OrderStrip.vue'

const props = defineProps<{ battle: GraphBattle }>()

const places = Object.keys(props.battle.places)
const graph = { nodes: places, edges: [] }
const tones = Object.fromEntries(places.map((id): [string, NodeTone] => [id, id === props.battle.start ? 'active' : 'settled']))
const captions = stepCaptions(places, props.battle.order, props.battle.values)
const legend = Object.entries(props.battle.places).map(([id, place]) => `${id} ${place.name}`).join(' · ')
</script>

<template>
  <div class="flex flex-col gap-4">
    <CaseMap :graph :places="battle.places" :weighted="false" :unit="battle.valueLabel" :tones :chosen="new Set()" :captions />
    <OrderStrip label="Urutan target" :order="battle.order" />
    <p class="text-xs leading-5 text-mute">
      Di bawah titik: urutan ditemukan · {{ battle.valueLabel }}. Titik merah muda adalah titik awal. {{ legend }}.
    </p>
  </div>
</template>
