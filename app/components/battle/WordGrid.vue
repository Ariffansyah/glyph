<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ words: readonly string[], verdicts: readonly boolean[], expected?: readonly boolean[] }>()

const cells = computed(() => props.words.map((word, index) => {
  const accepted = props.verdicts[index] === true
  const wrong = props.expected !== undefined && props.expected[index] !== accepted
  return {
    word: word === '' ? 'ε' : word,
    label: `${accepted ? 'diterima' : 'ditolak'}${wrong ? ', berbeda dari target' : ''}`,
    tone: [accepted ? 'border-ok/50 bg-ok/15 text-ok' : 'border-line text-mute', wrong ? 'ring-2 ring-bad ring-offset-2 ring-offset-surface' : ''],
  }
}))
</script>

<template>
  <ul class="grid grid-cols-[repeat(auto-fill,minmax(3.75rem,1fr))] gap-1.5">
    <li
      v-for="cell in cells"
      :key="cell.word"
      class="flex min-h-8 items-center justify-center rounded border px-1 font-mono text-xs"
      :class="cell.tone"
      :title="`${cell.word}: ${cell.label}`"
    >
      {{ cell.word }}<span class="sr-only">: {{ cell.label }}</span>
    </li>
  </ul>
</template>
