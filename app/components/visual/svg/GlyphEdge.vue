<script setup lang="ts">
import { computed } from 'vue'
import type { EdgeGeometry } from '~/utils/geometry'
import { type EdgeTone, edgeTones } from '~/utils/tones'

const props = defineProps<{
  geometry: EdgeGeometry
  tone: EdgeTone
  label?: string
  directed?: boolean
  draw?: 'forward' | 'reverse'
}>()

const labelWidth = computed(() => 14 + (props.label?.length ?? 0) * 9.6)
</script>

<template>
  <g class="transition-colors duration-300" :class="edgeTones[tone]">
    <path
      :d="geometry.path"
      fill="none"
      stroke="currentColor"
      :stroke-width="tone === 'active' ? 3 : 2"
      :pathLength="draw ? 1 : undefined"
      :class="draw && `edge-draw-${draw}`"
    />
    <polygon v-if="directed" :points="geometry.arrow" fill="currentColor" />
    <g v-if="label" :transform="`translate(${geometry.label.x} ${geometry.label.y})`">
      <g class="max-sm:scale-125">
        <rect :x="-labelWidth / 2" y="-12" :width="labelWidth" height="24" rx="3" class="fill-canvas" stroke="currentColor" />
        <text text-anchor="middle" dominant-baseline="central" class="fill-ink font-mono text-base">{{ label }}</text>
      </g>
    </g>
  </g>
</template>
