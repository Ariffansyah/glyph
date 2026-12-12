<script setup lang="ts">
import { findCase } from '#shared/cases/catalog'
import { tracksByTopic } from '#shared/course/catalog'
import { createError, useRoute } from '#imports'
import CaseView from '~/components/case/CaseView.vue'
import { usePageMeta } from '~/composables/usePageMeta'

const route = useRoute()
const studyCase = findCase(String(route.params.id))
if (!studyCase) throw createError({ statusCode: 404, statusMessage: 'Studi kasus ini tidak ada.' })

usePageMeta(studyCase.title, studyCase.story[0] ?? studyCase.title)
</script>

<template>
  <CaseView :study-case :track="tracksByTopic[studyCase.topic]" />
</template>
