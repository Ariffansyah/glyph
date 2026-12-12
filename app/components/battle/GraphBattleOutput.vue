<script setup lang="ts">
import { computed } from 'vue'
import { edgeKey } from '#shared/cases/grade'
import { tracksByTopic } from '#shared/course/catalog'
import { graphAlgorithms } from '#shared/engines/graphAlgorithms'
import type { GraphBattle, GraphBattleResult } from '#shared/types/battle'
import { stepCaptions } from '~/utils/battleView'
import type { NodeTone } from '~/utils/tones'
import CaseMap from '~/components/case/CaseMap.vue'
import OrderStrip from './OrderStrip.vue'

const props = defineProps<{ battle: GraphBattle, result: GraphBattleResult }>()

const places = Object.keys(props.battle.places)
const { weighted } = graphAlgorithms[props.battle.topic]
const { label } = tracksByTopic[props.battle.topic]

const tones = computed(() => Object.fromEntries(places.map((id): [string, NodeTone] => [id, props.result.hits.includes(id) ? 'accept' : 'reject'])))
const captions = computed(() => stepCaptions(places, props.result.order, props.result.values))
const tree = computed(() => new Set(Object.entries(props.result.parents).map(([node, parent]) => edgeKey({ from: node, to: parent }))))
const blank = { graph: { nodes: places, edges: [] }, captions: Object.fromEntries(places.map(id => [id, ''])) }
</script>

<template>
  <div v-if="result.graph" class="flex flex-col gap-4">
    <CaseMap :graph="result.graph" :places="battle.places" :weighted :unit="battle.valueLabel" :tones :chosen="tree" :captions />
    <OrderStrip label="Urutanmu" :order="result.order" :target="battle.order" />
    <p class="text-xs leading-5 text-mute">
      Hijau: urutan dan {{ battle.valueLabel }} sama dengan target. Merah: belum sama. Garis merah muda adalah sisi yang dipakai {{ label }}.
    </p>
  </div>
  <p v-else-if="result.errors.length > 0" class="rounded-md border border-dashed border-line-strong p-6 text-sm leading-6 text-mute">
    Perbaiki baris yang salah di editor, lalu hasilnya muncul di sini.
  </p>
  <div v-else class="flex flex-col gap-4">
    <CaseMap :graph="blank.graph" :places="battle.places" :weighted="false" :unit="battle.valueLabel" :tones="{}" :chosen="new Set()" :captions="blank.captions" />
    <p class="text-sm leading-6 text-mute">
      Peta masih kosong. Tulis sisi pertama di editor, dan {{ label }} langsung berjalan pada rancanganmu.
    </p>
  </div>
</template>
