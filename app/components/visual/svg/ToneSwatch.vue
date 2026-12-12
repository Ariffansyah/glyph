<script setup lang="ts">
import { octagon } from '~/utils/geometry'
import { type NodeTone, nodeTones } from '~/utils/tones'

defineProps<{ tone: NodeTone }>()

const OUTLINE = octagon(8, 3)
</script>

<template>
  <svg viewBox="-10 -10 20 20" class="size-4 shrink-0" shape-rendering="crispEdges" aria-hidden="true" focusable="false">
    <polygon :points="OUTLINE" stroke-width="2" :class="nodeTones[tone].shape" />
  </svg>
</template>
