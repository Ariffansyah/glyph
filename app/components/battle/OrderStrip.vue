<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ label: string, order: readonly string[], target?: readonly string[] }>()

const chips = computed(() => props.order.map((node, index) => ({
  key: `${index}-${node}`,
  node,
  tone: toneAt(node, index),
})))

function toneAt(node: string, index: number): string {
  if (!props.target) return 'bg-line text-ink'
  return props.target[index] === node ? 'bg-ok/15 text-ok' : 'bg-bad/15 text-bad'
}
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <p class="text-xs font-semibold text-mute">
      {{ label }}
    </p>
    <ol v-if="chips.length > 0" class="flex flex-wrap items-center gap-1">
      <li v-for="(chip, index) in chips" :key="chip.key" class="flex items-center gap-1">
        <span v-if="index > 0" class="text-xs text-line-strong" aria-hidden="true">→</span>
        <span class="chamfer px-1.5 py-0.5 font-mono text-xs" :class="chip.tone">{{ chip.node }}</span>
      </li>
    </ol>
    <p v-else class="font-mono text-xs text-mute">
      –
    </p>
  </div>
</template>
