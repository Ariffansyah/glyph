<script setup lang="ts">
import { computed, ref } from 'vue'
import type { TraceTask } from '#shared/trace/traceTasks'
import type { TracePhase } from '~/composables/useTrace'
import FormField from '~/components/ui/FormField.vue'
import GlyphMascot from '~/components/ui/GlyphMascot.vue'

const props = defineProps<{ task: TraceTask, phase: TracePhase, number: number, total: number, mistakes: number, allowed: number, note: string }>()
const emit = defineEmits<{ submit: [value: string], next: [] }>()

const FEEDBACK: Readonly<Record<TracePhase, { mood: 'idle' | 'happy' | 'think', title: string, tone: string }>> = {
  ask: { mood: 'idle', title: '', tone: '' },
  retry: { mood: 'think', title: 'Belum tepat. Coba sekali lagi.', tone: 'border-bad/60 text-bad' },
  correct: { mood: 'happy', title: 'Tepat!', tone: 'border-ok/60 text-ok' },
  revealed: { mood: 'think', title: 'Belum tepat.', tone: 'border-bad/60 text-bad' },
}

const typed = ref('')
const feedback = computed(() => FEEDBACK[props.phase])
const resolved = computed(() => props.phase === 'correct' || props.phase === 'revealed')
const detail = computed(() => ({
  ask: '',
  retry: props.task.hint,
  correct: props.note,
  revealed: `Jawaban yang benar: ${props.task.answer}. ${props.note}`,
})[props.phase])

function optionTone(option: string): string {
  return resolved.value && option === props.task.answer ? 'border-ok bg-ok/10' : ''
}
</script>

<template>
  <section class="panel flex flex-col gap-4" aria-labelledby="judul-tugas">
    <div class="flex items-center gap-3">
      <GlyphMascot :mood="feedback.mood" />
      <div class="flex flex-col gap-1">
        <p class="text-sm font-semibold text-blush">
          Langkah {{ number }} dari {{ total }}
        </p>
        <p class="text-xs text-mute">
          Kesalahan: {{ mistakes }} dari maksimal {{ allowed }}
        </p>
      </div>
    </div>
    <h2 id="judul-tugas" class="text-lg font-semibold leading-7 text-ink">
      {{ task.prompt }}
    </h2>
    <div :class="{ shake: phase === 'retry' }">
      <div v-if="task.options" class="flex flex-wrap gap-2" role="group" aria-labelledby="judul-tugas">
        <button
          v-for="option in task.options"
          :key="option"
          type="button"
          class="control font-mono"
          :class="optionTone(option)"
          :disabled="resolved"
          @click="emit('submit', option)"
        >
          {{ option }}
        </button>
      </div>
      <form v-else class="flex items-end gap-2" @submit.prevent="emit('submit', typed)">
        <FormField v-slot="{ fieldId }" label="Jawabanmu" class="flex-1">
          <input :id="fieldId" v-model="typed" type="text" inputmode="numeric" autocomplete="off" class="field min-h-11" :disabled="resolved">
        </FormField>
        <button type="submit" class="control control-primary" :disabled="resolved || typed.trim() === ''">
          Cek
        </button>
      </form>
    </div>
    <div role="status" aria-live="polite">
      <div v-if="phase !== 'ask'" class="flex flex-col gap-2 rounded-md border p-4" :class="feedback.tone">
        <p class="font-semibold">
          {{ feedback.title }}
        </p>
        <p class="text-sm leading-6 text-mute">
          {{ detail }}
        </p>
      </div>
    </div>
    <button v-if="resolved" type="button" class="control control-primary self-start" @click="emit('next')">
      {{ number < total ? 'Langkah berikutnya' : 'Lihat hasil' }}
    </button>
  </section>
</template>
