<script setup lang="ts">
import { computed } from 'vue'
import type { Graph, GraphEdge, GraphFrame } from '#shared/types/graph'
import { formatDistance } from '#shared/utils/format'
import { circleLayout, GRAPH_BOX, linkGeometry } from '~/utils/geometry'
import type { EdgeTone, NodeTone } from '~/utils/tones'
import GlyphEdge from '~/components/visual/svg/GlyphEdge.vue'
import GlyphNode from '~/components/visual/svg/GlyphNode.vue'
import NodeHotspots from './NodeHotspots.vue'
import ToneSwatch from '~/components/visual/svg/ToneSwatch.vue'

type Draw = 'forward' | 'reverse'

const props = defineProps<{ graph: Graph, frame: GraphFrame, weighted: boolean, selectAction?: string }>()
const emit = defineEmits<{ select: [node: string] }>()

const LEGEND: readonly { tone: NodeTone, label: string }[] = [
  { tone: 'idle', label: 'Belum ditemukan' },
  { tone: 'queued', label: 'Di frontier' },
  { tone: 'active', label: 'Sedang diproses' },
  { tone: 'settled', label: 'Sudah dijelajahi' },
]

const layout = computed(() => circleLayout(props.graph.nodes))
const activeKey = computed(() => props.frame.activeEdge && `${props.frame.activeEdge.from}>${props.frame.activeEdge.to}`)

const nodes = computed(() => layout.value.points.map(point => ({
  ...point,
  tone: nodeTone(point.id),
  caption: formatDistance(props.frame.distances[point.id] ?? Infinity),
})))

const edges = computed(() => props.graph.edges.map((edge) => {
  const draw = drawOf(edge)
  return {
    key: `${edge.from}-${edge.to}`,
    draw,
    tone: edgeTone(edge, draw),
    label: props.weighted ? String(edge.weight) : undefined,
    geometry: linkGeometry(layout.value.at(edge.from), layout.value.at(edge.to)),
  }
}))

function nodeTone(id: string): NodeTone {
  if (id === props.frame.current) return 'active'
  if (props.frame.settled.includes(id)) return 'settled'
  if (props.frame.frontier.some(entry => entry.node === id)) return 'queued'
  return 'idle'
}

function drawOf(edge: GraphEdge): Draw | undefined {
  if (activeKey.value === `${edge.from}>${edge.to}`) return 'forward'
  if (activeKey.value === `${edge.to}>${edge.from}`) return 'reverse'
  return undefined
}

function edgeTone(edge: GraphEdge, draw: Draw | undefined): EdgeTone {
  if (draw) return 'active'
  const { parents } = props.frame
  return parents[edge.to] === edge.from || parents[edge.from] === edge.to ? 'tree' : 'idle'
}
</script>

<template>
  <figure class="flex flex-col gap-3">
    <div class="relative mx-auto w-full max-sm:-mx-4 max-sm:w-[calc(100%+2rem)] max-w-md">
      <svg :viewBox="`${GRAPH_BOX.x} ${GRAPH_BOX.y} ${GRAPH_BOX.width} ${GRAPH_BOX.height}`" class="w-full" role="img" :aria-label="`Graf dengan ${graph.nodes.length} simpul dan ${graph.edges.length} sisi`">
        <GlyphEdge v-for="edge in edges" :key="edge.key" :geometry="edge.geometry" :tone="edge.tone" :draw="edge.draw" :label="edge.label" />
        <GlyphNode v-for="node in nodes" :key="node.id" :x="node.x" :y="node.y" :label="node.id" :tone="node.tone" :caption="node.caption" />
      </svg>
      <NodeHotspots v-if="selectAction" :points="layout.points" :action="selectAction" @select="emit('select', $event)" />
    </div>
    <figcaption>
      <ul class="flex flex-wrap gap-x-4 gap-y-2 text-xs text-mute">
        <li v-for="item in LEGEND" :key="item.tone" class="flex items-center gap-1.5">
          <ToneSwatch :tone="item.tone" />{{ item.label }}
        </li>
        <li class="flex items-center gap-1.5">
          <span class="h-0.5 w-4 bg-blush" aria-hidden="true" />Sisi menuju induk
        </li>
      </ul>
    </figcaption>
  </figure>
</template>
