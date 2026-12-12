<script setup lang="ts">
import { findTrack } from '#shared/course/catalog'
import { createError, useRoute } from '#imports'
import QuizRunner from '~/components/quiz/QuizRunner.vue'
import { usePageMeta } from '~/composables/usePageMeta'

const route = useRoute()
const track = findTrack(String(route.params.topic))
if (!track) throw createError({ statusCode: 404, statusMessage: 'Latihan untuk topik ini tidak ada.' })

usePageMeta(`Latihan ${track.label}`, `Lima soal prediksi langkah ${track.title} yang dibuat acak dari mesin simulasi.`)
</script>

<template>
  <QuizRunner :track />
</template>
