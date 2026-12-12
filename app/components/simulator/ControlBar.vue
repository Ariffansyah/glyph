<script setup lang="ts">
import { computed, useId } from 'vue'
import PixelGlyph from '~/components/ui/PixelGlyph.vue'

const props = defineProps<{ position: number, total: number, playing: boolean }>()
const emit = defineEmits<{ toggle: [], reset: [], back: [], forward: [] }>()
const speed = defineModel<number>('speed', { required: true })

const SPEEDS = [0.5, 1, 2, 4]
const speedId = useId()

const steppers = computed(() => {
  const atStart = props.position === 0
  const atEnd = props.position >= props.total - 1
  return [
    { id: 'reset', glyph: 'reset', label: 'Kembali ke langkah pertama', disabled: atStart, run: () => emit('reset') },
    { id: 'back', glyph: 'previous', label: 'Langkah sebelumnya', disabled: atStart, run: () => emit('back') },
    { id: 'forward', glyph: 'next', label: 'Langkah berikutnya', disabled: atEnd, run: () => emit('forward') },
  ] as const
})
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <button type="button" class="control control-primary min-w-28" @click="emit('toggle')">
      <PixelGlyph :name="playing ? 'pause' : 'play'" class="size-3.5" />
      {{ playing ? 'Jeda' : 'Putar' }}
    </button>
    <button
      v-for="stepper in steppers"
      :key="stepper.id"
      type="button"
      class="control"
      :disabled="stepper.disabled"
      :aria-label="stepper.label"
      :title="stepper.label"
      @click="stepper.run"
    >
      <PixelGlyph :name="stepper.glyph" class="size-3.5" />
    </button>
    <p class="font-mono text-sm text-mute sm:ml-auto">
      Langkah <span class="text-ink">{{ position + 1 }}</span>/{{ total }}
    </p>
    <div class="flex items-center gap-2">
      <label :for="speedId" class="text-sm text-mute">Kecepatan</label>
      <select :id="speedId" v-model.number="speed" class="field min-h-11 w-auto">
        <option v-for="option in SPEEDS" :key="option" :value="option">
          {{ option }}×
        </option>
      </select>
    </div>
  </div>
</template>
