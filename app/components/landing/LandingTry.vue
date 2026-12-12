<script setup lang="ts">
import { ref } from 'vue'
import { buildQuiz } from '#shared/quiz/buildQuiz'
import { navigateTo } from '#imports'
import QuizCard from '~/components/quiz/QuizCard.vue'

const SAMPLE_SEED = 2026

const question = buildQuiz('dijkstra', SAMPLE_SEED)[1]
const picked = ref<number>()
</script>

<template>
  <section class="flex flex-col gap-5" aria-labelledby="judul-coba-soal">
    <div class="flex max-w-2xl flex-col gap-2">
      <h2 id="judul-coba-soal" class="heading-lg">
        Coba satu langkah Dijkstra
      </h2>
      <p class="leading-7 text-ink">
        Soal ini dibuat acak oleh mesin yang sama dengan latihan sungguhan. Pilih jawabanmu, lalu baca alasannya.
      </p>
    </div>
    <QuizCard
      v-if="question"
      :question
      :number="1"
      :total="1"
      :picked
      next-label="Kerjakan latihan Dijkstra lengkap"
      @pick="picked = $event"
      @next="navigateTo('/latihan/dijkstra')"
    />
  </section>
</template>
