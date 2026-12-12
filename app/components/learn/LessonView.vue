<script setup lang="ts">
import { computed } from 'vue'
import { XP } from '#shared/course/catalog'
import type { Lesson, Track } from '#shared/types/course'
import LessonDemo from './LessonDemo.vue'
import LessonFooter from './LessonFooter.vue'
import LessonProse from './LessonProse.vue'
import PageIntro from '~/components/layout/PageIntro.vue'

const props = defineProps<{ track: Track, lesson: Lesson }>()

const position = computed(() => props.track.lessons.indexOf(props.lesson) + 1)
const sections = computed(() => props.lesson.blocks.map((block, order) => ({ id: `${props.lesson.id}-${order}`, block })))
</script>

<template>
  <article class="flex flex-col gap-6">
    <PageIntro :track :meta="`Pelajaran ${position} dari ${track.lessons.length} · ${XP.lesson} XP`" :title="lesson.title" :summary="lesson.summary" />
    <template v-for="section in sections" :key="section.id">
      <LessonDemo v-if="section.block.kind === 'demo'" :topic="track.topic" :preset-id="section.block.presetId" />
      <LessonProse v-else :block="section.block" />
    </template>
    <LessonFooter :track :lesson />
  </article>
</template>
