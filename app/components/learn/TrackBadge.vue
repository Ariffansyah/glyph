<script setup lang="ts">
import type { Topic } from '#shared/types/topic'
import PixelGlyph from '~/components/ui/PixelGlyph.vue'

defineProps<{ topic: Topic, label: string, earned: boolean }>()

const GLYPHS = { bfs: 'badgeBfs', dfs: 'badgeDfs', dijkstra: 'badgeDijkstra', prim: 'badgePrim', dfa: 'badgeDfa' } as const
</script>

<template>
  <span role="img" class="inline-flex shrink-0" :aria-label="`Lencana ${label} ${earned ? 'sudah diraih' : 'belum diraih'}`">
    <PixelGlyph :name="GLYPHS[topic]" class="size-full transition-[filter,color] duration-500" :class="earned ? 'text-ink' : 'text-line-strong grayscale'" />
  </span>
</template>
