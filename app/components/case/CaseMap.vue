<script setup lang="ts">
import { computed } from 'vue'
import { edgeKey } from '#shared/cases/grade'
import type { Graph } from '#shared/types/graph'
import type { Place } from '#shared/types/studyCase'
import { linkGeometry, STAGE_SIZE, STAGE_VIEWBOX } from '~/utils/geometry'
import type { NodeTone } from '~/utils/tones'
import GlyphEdge from '~/components/visual/svg/GlyphEdge.vue'
import GlyphNode from '~/components/visual/svg/GlyphNode.vue'
import NodeHotspots from '~/components/visual/NodeHotspots.vue'

const props = defineProps<{
  graph: Graph
  places: Readonly<Record<string, Place>>
  weighted: boolean
  unit: string
  tones: Readonly<Record<string, NodeTone>>
  chosen: ReadonlySet<string>
  captions?: Readonly<Record<string, string>>
  nodeAction?: string
  edgeAction?: string
}>()
const emit = defineEmits<{ node: [id: string], edge: [key: string] }>()

const points = computed(() => Object.entries(props.places).map(([id, place]) => ({ id, ...place })))

const edges = computed(() => props.graph.edges.map((edge) => {
  const key = edgeKey(edge)
  const geometry = linkGeometry(placeOf(edge.from), placeOf(edge.to))
  return {
    key,
    geometry,
    tone: props.chosen.has(key) ? 'active' as const : 'idle' as const,
    label: props.weighted ? String(edge.weight) : undefined,
    name: `${placeOf(edge.from).name} ke ${placeOf(edge.to).name}, ${edge.weight} ${props.unit}`,
    left: `${(geometry.label.x / STAGE_SIZE.width) * 100}%`,
    top: `${(geometry.label.y / STAGE_SIZE.height) * 100}%`,
  }
}))

function placeOf(id: string): Place {
  return props.places[id] ?? { name: id, x: 0, y: 0 }
}
</script>

<template>
  <figure class="flex flex-col gap-3">
    <div class="relative mx-auto w-full max-w-xl">
      <svg :viewBox="STAGE_VIEWBOX" class="w-full" role="img" :aria-label="`Peta dengan ${graph.nodes.length} titik dan ${graph.edges.length} jalur`">
        <GlyphEdge v-for="edge in edges" :key="edge.key" :geometry="edge.geometry" :tone="edge.tone" :label="edge.label" />
        <GlyphNode v-for="point in points" :key="point.id" :x="point.x" :y="point.y" :label="point.id" :tone="tones[point.id] ?? 'idle'" :caption="captions?.[point.id] ?? point.name" />
      </svg>
      <NodeHotspots v-if="nodeAction" :points :action="nodeAction" @select="emit('node', $event)" />
      <div v-if="edgeAction" class="absolute inset-0">
        <button
          v-for="edge in edges"
          :key="edge.key"
          type="button"
          class="edge-hotspot"
          :style="{ left: edge.left, top: edge.top }"
          :aria-pressed="chosen.has(edge.key)"
          :aria-label="`${edgeAction} ${edge.name}`"
          :title="`${edgeAction} ${edge.name}`"
          @click="emit('edge', edge.key)"
        />
      </div>
    </div>
    <figcaption>
      <slot />
    </figcaption>
  </figure>
</template>
