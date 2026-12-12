<script setup lang="ts">
import type { Track } from '#shared/types/course'
import TrailNav from './TrailNav.vue'

defineProps<{ track: Track, meta: string, title: string, summary: string }>()
</script>

<template>
  <header class="flex max-w-3xl flex-col gap-3">
    <TrailNav :trail="[{ label: 'Peta belajar', to: '/belajar' }, { label: track.title, to: `/belajar#topik-${track.topic}` }]" />
    <h1 class="heading-xl">
      {{ title }}
    </h1>
    <p class="leading-7 text-mute">
      {{ summary }}
    </p>
    <p class="text-sm text-blush">
      {{ meta }}
    </p>
  </header>
</template>
