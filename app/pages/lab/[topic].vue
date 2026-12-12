<script setup lang="ts">
import { findTrack } from '#shared/course/catalog'
import { createError, useRoute } from '#imports'
import TraceLab from '~/components/lab/TraceLab.vue'
import { usePageMeta } from '~/composables/usePageMeta'

const route = useRoute()
const track = findTrack(String(route.params.topic))
if (!track) throw createError({ statusCode: 404, statusMessage: 'Lab untuk topik ini tidak ada.' })

usePageMeta(`Lab hitung ${track.label}`, `Jalankan ${track.title} dengan tanganmu: pilih langkah berikutnya, hitung nilainya, dan biarkan mesin simulasi memeriksanya.`)
</script>

<template>
  <TraceLab :track />
</template>
