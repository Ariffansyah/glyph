<script setup lang="ts">
import { QUIZ_PASS_SCORE } from '#shared/quiz/buildQuiz'
import { XP } from '#shared/course/catalog'
import type { Track } from '#shared/types/course'
import { useQuiz } from '~/composables/useQuiz'
import PageIntro from '~/components/layout/PageIntro.vue'
import QuizCard from './QuizCard.vue'
import ResultCard from '~/components/ui/ResultCard.vue'

const props = defineProps<{ track: Track }>()

const MARKS: Readonly<Record<string, { tone: string, label: string }>> = {
  current: { tone: 'border-pink', label: 'sedang dikerjakan' },
  pending: { tone: 'border-line-strong', label: 'belum dijawab' },
  right: { tone: 'border-ok bg-ok', label: 'benar' },
  wrong: { tone: 'border-bad bg-bad', label: 'salah' },
}

const { questions, current, index, picked, marks, outcome, pick, next, restart } = useQuiz(props.track.topic)
</script>

<template>
  <div class="flex flex-col gap-6">
    <PageIntro
      :track
      :meta="`Latihan prediksi · ${XP.quiz} XP`"
      :title="`Prediksi langkah ${track.title}`"
      :summary="`Lima soal dibuat acak dari mesin simulasi yang sama dengan demo. Jawab benar minimal ${QUIZ_PASS_SCORE} untuk lulus.`"
    />
    <ol class="flex gap-1.5" aria-label="Status soal">
      <li v-for="mark in marks" :key="mark.number" class="h-2 w-10 rounded-sm border transition-colors duration-300" :class="MARKS[mark.state]?.tone">
        <span class="sr-only">Soal {{ mark.number }}: {{ MARKS[mark.state]?.label }}</span>
      </li>
    </ol>
    <ResultCard v-if="outcome" :outcome retry-label="Coba soal baru" @restart="restart" />
    <QuizCard v-else-if="current" :key="index" :question="current" :number="index + 1" :total="questions.length" :picked @pick="pick" @next="next" />
  </div>
</template>
