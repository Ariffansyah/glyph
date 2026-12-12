<script setup lang="ts">
import type { LessonBlock } from '#shared/types/course'

defineProps<{ block: Exclude<LessonBlock, { kind: 'demo' }> }>()
</script>

<template>
  <p v-if="block.kind === 'text'" class="max-w-3xl leading-7 text-ink">
    {{ block.text }}
  </p>
  <ul v-else-if="block.kind === 'points'" class="flex max-w-3xl flex-col gap-2">
    <li v-for="item in block.items" :key="item" class="flex gap-3 leading-7 text-ink">
      <span class="chamfer mt-2.5 size-2 shrink-0 bg-pink" aria-hidden="true" />
      {{ item }}
    </li>
  </ul>
  <pre v-else class="code-block max-w-3xl"><code>{{ block.code }}</code></pre>
</template>
