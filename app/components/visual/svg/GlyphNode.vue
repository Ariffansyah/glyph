<script setup lang="ts">
import { computed } from 'vue'
import { NODE_HALF, octagon } from '~/utils/geometry'
import { type NodeTone, nodeTones } from '~/utils/tones'

const props = defineProps<{
  x: number
  y: number
  label: string
  tone: NodeTone
  caption?: string
  accepting?: boolean
  initial?: boolean
}>()

const OUTLINE = octagon(NODE_HALF, 7)
const INNER_OUTLINE = octagon(NODE_HALF - 5, 5)
const ENTRY_LINE = `M${-NODE_HALF - 32} 0H${-NODE_HALF - 8}`
const ENTRY_HEAD = `${-NODE_HALF - 2},0 ${-NODE_HALF - 10},-5 ${-NODE_HALF - 10},5`

const style = computed(() => nodeTones[props.tone])
</script>

<template>
  <g :transform="`translate(${x} ${y})`">
    <g v-if="initial" class="text-ink">
      <path :d="ENTRY_LINE" stroke="currentColor" stroke-width="2" />
      <polygon :points="ENTRY_HEAD" fill="currentColor" />
    </g>
    <g :class="{ 'glyph-pop': style.pop }" shape-rendering="crispEdges">
      <polygon :points="OUTLINE" stroke-width="2" class="transition-colors duration-300" :class="style.shape" />
      <polygon v-if="accepting" :points="INNER_OUTLINE" fill="none" stroke-width="2" class="transition-colors duration-300" :class="style.ring" />
    </g>
    <text text-anchor="middle" dominant-baseline="central" class="font-mono text-lg font-semibold transition-colors duration-300" :class="[style.text, { 'max-sm:text-2xl': label.length <= 2 }]">{{ label }}</text>
    <text v-if="caption" :y="NODE_HALF + 18" text-anchor="middle" paint-order="stroke" stroke-width="4" class="fill-mute stroke-canvas font-mono text-base max-sm:text-xl">{{ caption }}</text>
  </g>
</template>
