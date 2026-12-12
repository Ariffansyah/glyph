<script setup lang="ts">
import { computed } from 'vue'
import type { QuizQuestion } from '#shared/types/quiz'
import GlyphMascot from '~/components/ui/GlyphMascot.vue'
import QuizFigure from './QuizFigure.vue'

const props = defineProps<{ question: QuizQuestion, number: number, total: number, picked?: number, nextLabel?: string }>()
const emit = defineEmits<{ pick: [choice: number], next: [] }>()

const answered = computed(() => props.picked !== undefined)
const correct = computed(() => props.picked === props.question.answer)
const choices = computed(() => props.question.choices.map((text, position) => ({ position, text, tone: choiceTone(position) })))

function choiceTone(position: number): string {
  if (!answered.value) return 'border-line-strong hover:border-blush'
  if (position === props.question.answer) return 'border-ok bg-ok/10'
  return position === props.picked ? 'border-bad bg-bad/10' : 'border-line text-mute'
}
</script>

<template>
  <article class="panel grid gap-6 lg:grid-cols-2">
    <QuizFigure :figure="question.figure" />
    <div class="flex flex-col gap-4">
      <p class="text-sm font-semibold text-blush">
        Soal {{ number }} dari {{ total }}
      </p>
      <h2 class="text-lg font-semibold leading-7 text-ink">
        {{ question.prompt }}
      </h2>
      <ul class="flex flex-col gap-2">
        <li v-for="choice in choices" :key="choice.position">
          <button
            type="button"
            class="choice"
            :class="choice.tone"
            :disabled="answered"
            :aria-pressed="picked === choice.position"
            @click="emit('pick', choice.position)"
          >
            {{ choice.text }}
          </button>
        </li>
      </ul>
      <div v-if="answered" role="status" class="flex flex-col gap-3 rounded-md border p-4" :class="correct ? 'border-ok/60' : 'border-bad/60'">
        <p class="flex items-center gap-3 font-semibold" :class="correct ? 'text-ok' : 'text-bad'">
          <GlyphMascot :mood="correct ? 'happy' : 'think'" />
          {{ correct ? 'Benar' : 'Belum tepat' }}
        </p>
        <p class="text-sm leading-6 text-mute">
          {{ question.explanation }}
        </p>
        <button type="button" class="control control-primary self-start" @click="emit('next')">
          {{ nextLabel ?? (number < total ? 'Soal berikutnya' : 'Lihat hasil') }}
        </button>
      </div>
    </div>
  </article>
</template>
