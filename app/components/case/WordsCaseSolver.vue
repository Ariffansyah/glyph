<script setup lang="ts">
import { computed, ref } from 'vue'
import { caseDfa } from '#shared/cases/grade'
import type { AutomatonFrame } from '#shared/types/automaton'
import type { WordsCase } from '#shared/types/studyCase'
import AutomatonCanvas from '~/components/visual/AutomatonCanvas.vue'

const props = defineProps<{ studyCase: WordsCase, busy: boolean }>()
const emit = defineEmits<{ check: [answer: readonly (boolean | null)[]], edit: [] }>()

const CHOICES = [
  { value: true, label: 'Keluar', tone: 'border-ok bg-ok/10 text-ok' },
  { value: false, label: 'Tidak keluar', tone: 'border-bad bg-bad/10 text-bad' },
] as const

const dfa = caseDfa(props.studyCase)
const startFrame: AutomatonFrame = { state: dfa.start, head: 0, transition: null, status: 'reading' }
const guesses = ref<(boolean | null)[]>(props.studyCase.words.map(() => null))

const rows = computed(() => props.studyCase.words.map((word, index) => ({
  word,
  coins: [...word].map(symbol => props.studyCase.symbols[symbol] ?? symbol).join(' + '),
  guess: guesses.value[index],
})))
const complete = computed(() => guesses.value.every(guess => guess !== null))

function choose(position: number, value: boolean): void {
  guesses.value = guesses.value.map((guess, index) => (index === position ? value : guess))
  emit('edit')
}
</script>

<template>
  <div class="flex flex-col gap-5">
    <AutomatonCanvas :dfa :frame="startFrame" />
    <ol class="flex flex-col">
      <li
        v-for="(row, position) in rows"
        :key="row.word"
        class="flex flex-col gap-3 border-t border-line py-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <div class="flex flex-col gap-0.5">
          <p class="font-mono text-base tracking-widest text-ink">
            {{ row.word }}
          </p>
          <p class="text-xs text-mute">
            {{ row.coins }}
          </p>
        </div>
        <div class="flex gap-2" role="group" :aria-label="`Tebakan untuk ${row.coins}`">
          <button
            v-for="choice in CHOICES"
            :key="choice.label"
            type="button"
            class="control"
            :class="row.guess === choice.value && choice.tone"
            :aria-pressed="row.guess === choice.value"
            @click="choose(position, choice.value)"
          >
            {{ choice.label }}
          </button>
        </div>
      </li>
    </ol>
    <button type="button" class="control control-primary self-start" :disabled="busy || !complete" @click="emit('check', guesses)">
      {{ complete ? 'Periksa jawaban' : 'Tebak semua urutan dulu' }}
    </button>
  </div>
</template>
