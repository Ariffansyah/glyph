<script setup lang="ts">
import { ref } from 'vue'
import type { Topic } from '#shared/types/topic'
import AutomatonWorkspace from '~/components/simulator/AutomatonWorkspace.vue'
import GraphWorkspace from '~/components/simulator/GraphWorkspace.vue'
import ModeSelector from '~/components/simulator/ModeSelector.vue'
import { topics } from '~/utils/topics'

const MODES: readonly Topic[] = ['bfs', 'dijkstra', 'dfa']

const mode = ref<Topic>('bfs')
</script>

<template>
  <div class="flex flex-col gap-5">
    <div class="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
      <p class="max-w-xl text-sm leading-6 text-mute">
        {{ topics[mode].summary }}
      </p>
      <ModeSelector v-model="mode" :topics="MODES" />
    </div>
    <AutomatonWorkspace v-if="mode === 'dfa'" />
    <GraphWorkspace v-else :key="mode" :algorithm="mode" />
  </div>
</template>
