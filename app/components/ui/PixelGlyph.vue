<script setup lang="ts">
import { computed } from 'vue'
import { type GlyphName, glyphs, pixelPath, viewBoxOf } from '~/utils/glyphs'

const props = defineProps<{ name: GlyphName }>()

const rows = computed(() => glyphs[props.name])
const accent = computed(() => pixelPath(rows.value, '+'))
</script>

<template>
  <svg :viewBox="viewBoxOf(rows)" shape-rendering="crispEdges" aria-hidden="true" focusable="false">
    <path :d="pixelPath(rows, '#')" fill="currentColor" />
    <path v-if="accent" :d="accent" class="fill-pink" />
  </svg>
</template>
