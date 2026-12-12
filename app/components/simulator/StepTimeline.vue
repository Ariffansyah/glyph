<script setup lang="ts">
import { computed } from 'vue'
import type { StepSnapshot } from '#shared/types/step'
import { stepKinds } from '~/utils/tones'
import SectionBlock from '~/components/ui/SectionBlock.vue'

const props = defineProps<{ steps: readonly StepSnapshot<unknown>[], active: number }>()
const emit = defineEmits<{ seek: [position: number] }>()

const kinds = computed(() => [...new Set(props.steps.map(step => step.kind))])
const scrubbed = computed({
  get: () => props.active,
  set: (value: number) => emit('seek', value),
})
</script>

<template>
  <SectionBlock title="Riwayat langkah" caption="Geser atau pilih kotak untuk melompat ke langkah itu.">
    <input v-model.number="scrubbed" type="range" min="0" :max="steps.length - 1" class="w-full accent-pink" aria-label="Geser langkah">
    <ol class="flex flex-wrap gap-1.5">
      <li v-for="(step, position) in steps" :key="step.id">
        <button
          type="button"
          class="flex size-8 items-center justify-center rounded-sm border font-mono text-xs transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 pointer-coarse:size-11"
          :class="[stepKinds[step.kind].cell, { 'ring-2 ring-ink ring-offset-2 ring-offset-surface': position === active }]"
          :aria-current="position === active ? 'step' : undefined"
          :aria-label="`Langkah ${step.id}: ${step.label}`"
          :title="step.label"
          @click="emit('seek', position)"
        >
          {{ step.id }}
        </button>
      </li>
    </ol>
    <ul class="flex flex-wrap gap-x-4 gap-y-1 text-xs text-mute">
      <li v-for="kind in kinds" :key="kind" class="flex items-center gap-1.5">
        <span class="size-2.5 rounded-[2px]" :class="stepKinds[kind].swatch" aria-hidden="true" />{{ stepKinds[kind].label }}
      </li>
    </ul>
  </SectionBlock>
</template>
