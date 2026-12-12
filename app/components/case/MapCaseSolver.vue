<script setup lang="ts">
import { computed, ref } from 'vue'
import { caseGraph, edgeKey, placeName, routeCost } from '#shared/cases/grade'
import { graphAlgorithms } from '#shared/engines/graphAlgorithms'
import { neighborsOf } from '#shared/engines/graphTrace'
import type { MapCase, RouteCase } from '#shared/types/studyCase'
import type { NodeTone } from '~/utils/tones'
import ToneSwatch from '~/components/visual/svg/ToneSwatch.vue'
import CaseMap from './CaseMap.vue'

interface KindCopy {
  readonly nodeAction?: string
  readonly edgeAction?: string
  readonly line?: string
  readonly legend: readonly (readonly [NodeTone, string])[]
}

const props = defineProps<{ studyCase: MapCase, busy: boolean }>()
const emit = defineEmits<{ check: [answer: readonly string[]], edit: [] }>()

const COPY: Readonly<Record<MapCase['kind'], KindCopy>> = {
  route: { nodeAction: 'Lewati', line: 'Rutemu', legend: [['active', 'Posisimu sekarang'], ['settled', 'Sudah dilewati'], ['queued', 'Tujuan']] },
  reach: { nodeAction: 'Tandai atau batalkan', legend: [['active', 'Titik awal'], ['settled', 'Kamu tandai'], ['idle', 'Belum ditandai']] },
  tree: { edgeAction: 'Pasang atau lepas kabel', line: 'Kabel terpasang', legend: [['settled', 'Tersambung'], ['idle', 'Belum tersambung']] },
}

const graph = caseGraph(props.studyCase)
const copy = COPY[props.studyCase.kind]
const firstPicks = props.studyCase.kind === 'route' ? [props.studyCase.start] : []
const weighted = props.studyCase.kind === 'tree' || (props.studyCase.kind === 'route' && graphAlgorithms[props.studyCase.topic].weighted)
const unit = props.studyCase.kind === 'reach' ? 'titik' : props.studyCase.unit

const picks = ref<string[]>([...firstPicks])
const hint = ref('')

const chosen = computed(() => {
  if (props.studyCase.kind === 'tree') return new Set(picks.value)
  if (props.studyCase.kind === 'reach') return new Set<string>()
  return new Set(picks.value.slice(1).map((node, index) => edgeKey({ from: picks.value[index] ?? '', to: node })))
})
const chosenEdges = computed(() => graph.edges.filter(edge => chosen.value.has(edgeKey(edge))))

const tones = computed(() => {
  const marks: Record<string, NodeTone> = {}
  const { studyCase } = props
  if (studyCase.kind === 'route') marks[studyCase.goal] = 'queued'
  const touched = studyCase.kind === 'tree' ? chosenEdges.value.flatMap(edge => [edge.from, edge.to]) : picks.value
  for (const node of touched) marks[node] = 'settled'
  if (studyCase.kind === 'route') marks[picks.value.at(-1) ?? studyCase.start] = 'active'
  if (studyCase.kind === 'reach') marks[studyCase.start] = 'active'
  return marks
})

const summary = computed(() => {
  const { studyCase } = props
  if (studyCase.kind === 'route') {
    const names = picks.value.map(node => placeName(studyCase, node)).join(' → ')
    return `${names} · ${routeCost(studyCase, picks.value) ?? 0} ${studyCase.unit}`
  }
  if (studyCase.kind === 'reach') return `${picks.value.length + 1} dari ${graph.nodes.length} titik ditandai menyala`
  const total = chosenEdges.value.reduce((sum, edge) => sum + edge.weight, 0)
  return `${chosenEdges.value.length} kabel · ${total} ${studyCase.unit}`
})

function pickNode(node: string): void {
  const { studyCase } = props
  if (studyCase.kind === 'route') extendRoute(studyCase, node)
  else if (studyCase.kind === 'reach' && node !== studyCase.start) update(toggled(picks.value, node))
}

function extendRoute(studyCase: RouteCase, node: string): void {
  const path = picks.value
  const last = path.at(-1) ?? studyCase.start
  if (path.includes(node)) {
    update(path.slice(0, path.indexOf(node) + 1))
  }
  else if (last === studyCase.goal) {
    hint.value = `Rute sudah sampai di ${placeName(studyCase, last)}. Periksa jawabanmu, atau klik titik yang sudah dilewati untuk mengubah rute.`
  }
  else if (neighborsOf(graph, last).some(next => next.node === node)) {
    update([...path, node])
  }
  else {
    hint.value = `Tidak ada jalur langsung dari ${placeName(studyCase, last)} ke ${placeName(studyCase, node)}.`
  }
}

function update(next: string[]): void {
  picks.value = next
  hint.value = ''
  emit('edit')
}

function toggled(items: readonly string[], item: string): string[] {
  return items.includes(item) ? items.filter(other => other !== item) : [...items, item]
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <CaseMap
      :graph
      :places="studyCase.places"
      :weighted
      :unit
      :tones
      :chosen
      :node-action="copy.nodeAction"
      :edge-action="copy.edgeAction"
      @node="pickNode"
      @edge="update(toggled(picks, $event))"
    >
      <ul class="flex flex-wrap gap-x-4 gap-y-2 text-xs text-mute">
        <li v-for="[tone, label] in copy.legend" :key="tone" class="flex items-center gap-1.5">
          <ToneSwatch :tone />{{ label }}
        </li>
        <li v-if="copy.line" class="flex items-center gap-1.5">
          <span class="h-0.5 w-4 bg-pink" aria-hidden="true" />{{ copy.line }}
        </li>
      </ul>
    </CaseMap>
    <p class="font-mono text-sm leading-6 text-ink" aria-live="polite">
      {{ summary }}
    </p>
    <p v-if="hint" role="status" class="text-sm leading-6 text-bad">
      {{ hint }}
    </p>
    <div class="flex flex-wrap gap-2">
      <button type="button" class="control control-primary" :disabled="busy" @click="emit('check', picks)">
        Periksa jawaban
      </button>
      <button v-if="studyCase.kind === 'route'" type="button" class="control" :disabled="picks.length < 2" @click="update(picks.slice(0, -1))">
        Mundur satu titik
      </button>
      <button type="button" class="control" :disabled="picks.length === firstPicks.length" @click="update([...firstPicks])">
        Ulangi
      </button>
    </div>
  </div>
</template>
