<script setup lang="ts">
import { findChallenge } from '#shared/challenges/catalog'
import { tracksByTopic } from '#shared/course/catalog'
import { createError, useRoute } from '#imports'
import ChallengeView from '~/components/challenge/ChallengeView.vue'
import { usePageMeta } from '~/composables/usePageMeta'

const route = useRoute()
const challenge = findChallenge(String(route.params.id))
if (!challenge) throw createError({ statusCode: 404, statusMessage: 'Tantangan ini tidak ada.' })

usePageMeta(challenge.title, challenge.brief[0] ?? challenge.title)
</script>

<template>
  <ChallengeView :challenge :track="tracksByTopic[challenge.topic]" />
</template>
