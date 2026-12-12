<script setup lang="ts">
import { findLesson, findTrack } from '#shared/course/catalog'
import { createError, useRoute } from '#imports'
import LessonView from '~/components/learn/LessonView.vue'
import { usePageMeta } from '~/composables/usePageMeta'

const route = useRoute()
const track = findTrack(String(route.params.topic))
const lesson = findLesson(String(route.params.lesson))
if (!track || !lesson || !track.lessons.includes(lesson)) {
  throw createError({ statusCode: 404, statusMessage: 'Pelajaran ini tidak ada di peta belajar.' })
}

usePageMeta(lesson.title, lesson.summary)
</script>

<template>
  <LessonView :track :lesson />
</template>
