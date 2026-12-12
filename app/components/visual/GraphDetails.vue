<script setup lang="ts">
import type { GraphAlgorithm, GraphFrame } from '#shared/types/graph'
import { graphViews } from '~/utils/graphViews'
import DistanceTable from './DistanceTable.vue'
import FrontierStrip from './FrontierStrip.vue'

withDefaults(defineProps<{ algorithm: GraphAlgorithm, nodes: readonly string[], frame: GraphFrame, withFrontier?: boolean }>(), {
  withFrontier: true,
})
</script>

<template>
  <FrontierStrip
    v-if="withFrontier"
    :title="graphViews[algorithm].frontier"
    :caption="graphViews[algorithm].order"
    :entries="frame.frontier"
  />
  <DistanceTable :nodes :frame :title="graphViews[algorithm].table" :distance-label="graphViews[algorithm].distance" />
</template>
