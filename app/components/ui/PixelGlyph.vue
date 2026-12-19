<script setup lang="ts">
import { computed } from 'vue'
import { type GlyphName, glyphs, pixelPath, viewBoxOf } from '~/utils/glyphs'

const props = defineProps<{ name: GlyphName }>()

const rows = computed(() => glyphs[props.name])
</script>

<template>
  <svg :viewBox="viewBoxOf(rows)" shape-rendering="crispEdges" aria-hidden="true" focusable="false">
    <path :d="pixelPath(rows, '#')" fill="currentColor" />
  </svg>
</template>
