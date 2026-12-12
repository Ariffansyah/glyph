<script setup lang="ts">
import { ref } from 'vue'
import { tracksByTopic } from '#shared/course/catalog'
import { graphAlgorithms } from '#shared/engines/graphAlgorithms'
import { mazePreset } from '#shared/presets/graphPresets'
import { parseGraph } from '#shared/validators/graphValidator'
import GraphWorkspace from '~/components/simulator/GraphWorkspace.vue'
import ModeSelector from '~/components/simulator/ModeSelector.vue'

type Explorer = 'bfs' | 'dfs'

const EXPLORERS: readonly Explorer[] = ['bfs', 'dfs']

const maze = parseGraph(mazePreset.source)
const orders = maze.ok
  ? EXPLORERS.map(topic => ({ topic, nodes: graphAlgorithms[topic].engine(maze.value, maze.value.nodes[0] ?? '').at(-1)?.frame.settled ?? [] }))
  : []
const mode = ref<Explorer>('bfs')
</script>

<template>
  <section class="flex flex-col gap-6" aria-labelledby="judul-banding">
    <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div class="flex max-w-2xl flex-col gap-2">
        <h2 id="judul-banding" class="heading-lg">
          Satu labirin, dua cara menjelajah
        </h2>
        <p class="leading-7 text-ink">
          BFS dan DFS sama-sama mulai dari A pada labirin yang sama. Ganti algoritmanya lalu tekan Putar: BFS menyebar lapis demi lapis, DFS menyusuri satu lorong sampai buntu sebelum mundur.
        </p>
      </div>
      <ModeSelector v-model="mode" :topics="EXPLORERS" />
    </div>
    <dl class="grid gap-3 sm:grid-cols-2">
      <div
        v-for="order in orders"
        :key="order.topic"
        class="flex flex-col gap-1 rounded-lg border p-4 transition-colors"
        :class="order.topic === mode ? 'border-pink/60 bg-pink/5' : 'border-line'"
      >
        <dt class="text-xs font-semibold text-mute">
          Urutan kunjungan {{ tracksByTopic[order.topic].label }}
        </dt>
        <dd class="font-mono text-ink">
          {{ order.nodes.join(' → ') }}
        </dd>
      </div>
    </dl>
    <GraphWorkspace :key="mode" :algorithm="mode" :preset="mazePreset" embedded />
  </section>
</template>
