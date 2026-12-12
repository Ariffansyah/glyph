<script setup lang="ts">
import { computed } from 'vue'
import type { GraphFrame } from '#shared/types/graph'
import { formatDistance } from '#shared/utils/format'
import SectionBlock from '~/components/ui/SectionBlock.vue'

const props = defineProps<{ nodes: readonly string[], frame: GraphFrame, title: string, distanceLabel: string }>()

const rows = computed(() => props.nodes.map(node => ({
  node,
  distance: formatDistance(props.frame.distances[node] ?? Infinity),
  parent: props.frame.parents[node] ?? '-',
  tone: rowTone(node),
})))

function rowTone(node: string): string {
  if (node === props.frame.current) return 'text-pink'
  if (node === props.frame.activeEdge?.to) return 'text-blush'
  if (props.frame.settled.includes(node)) return 'text-ink'
  return 'text-mute'
}
</script>

<template>
  <SectionBlock :title>
    <table class="data-table">
      <thead>
        <tr>
          <th scope="col">
            Simpul
          </th>
          <th scope="col">
            {{ distanceLabel }}
          </th>
          <th scope="col">
            Induk
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.node" :class="row.tone">
          <th scope="row">
            {{ row.node }}
          </th>
          <td>{{ row.distance }}</td>
          <td>{{ row.parent }}</td>
        </tr>
      </tbody>
    </table>
  </SectionBlock>
</template>
