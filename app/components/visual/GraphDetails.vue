<script setup lang="ts">
import type { GraphAlgorithm, GraphFrame } from '#shared/types/graph'
import { graphViews } from '~/utils/graphViews'
import DistanceTable from './DistanceTable.vue'
import FrontierStrip from './FrontierStrip.vue'

defineProps<{ algorithm: GraphAlgorithm, nodes: readonly string[], frame: GraphFrame }>()
</script>

<template>
  <FrontierStrip
    :title="graphViews[algorithm].frontier"
    :caption="graphViews[algorithm].order"
    :entries="frame.frontier"
  />
  <DistanceTable :nodes="[...nodes].sort()" :frame title="Tabel jarak" :distance-label="graphViews[algorithm].distance" />
</template>
