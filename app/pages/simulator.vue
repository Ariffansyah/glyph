<script setup lang="ts">
import { ref } from 'vue'
import { tracks, tracksByTopic } from '#shared/course/catalog'
import type { Topic } from '#shared/types/topic'
import AutomatonWorkspace from '~/components/simulator/AutomatonWorkspace.vue'
import GraphWorkspace from '~/components/simulator/GraphWorkspace.vue'
import ModeSelector from '~/components/simulator/ModeSelector.vue'
import { usePageMeta } from '~/composables/usePageMeta'

usePageMeta('Simulator', 'Simulasikan BFS, DFS, Dijkstra, Prim, dan DFA dengan graf atau automata buatanmu sendiri, langkah demi langkah.')

const TOPICS = tracks.map(track => track.topic)

const mode = ref<Topic>('bfs')
</script>

<template>
  <div class="flex flex-col gap-5">
    <div class="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
      <div class="flex flex-col gap-2">
        <h1 class="heading-xl">
          Simulator
        </h1>
        <p class="max-w-xl text-sm leading-6 text-mute">
          {{ tracksByTopic[mode].summary }}
        </p>
      </div>
      <ModeSelector v-model="mode" :topics="TOPICS" />
    </div>
    <AutomatonWorkspace v-if="mode === 'dfa'" />
    <GraphWorkspace v-else :algorithm="mode" />
  </div>
</template>
