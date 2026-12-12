<script setup lang="ts">
import type { FrontierEntry } from '#shared/types/graph'
import SectionBlock from '~/components/ui/SectionBlock.vue'

defineProps<{ title: string, caption: string, entries: readonly FrontierEntry[] }>()
</script>

<template>
  <SectionBlock :title :caption>
    <TransitionGroup tag="ol" name="queue" class="flex flex-wrap gap-1.5">
      <li v-for="entry in entries" :key="entry.node" class="chamfer flex items-baseline gap-1.5 bg-blush/15 px-2.5 py-1.5 font-mono text-sm">
        <span class="text-ink">{{ entry.node }}</span>
        <span class="text-xs text-blush">{{ entry.priority }}</span>
      </li>
    </TransitionGroup>
    <p v-if="entries.length === 0" class="text-sm text-mute">
      Kosong
    </p>
  </SectionBlock>
</template>
