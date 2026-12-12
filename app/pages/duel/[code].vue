<script setup lang="ts">
import type { DuelState } from '#shared/types/duel'
import { createError, useFetch, useRoute } from '#imports'
import DuelRoom from '~/components/duel/DuelRoom.vue'
import { usePageMeta } from '~/composables/usePageMeta'

const route = useRoute()
const code = String(route.params.code).toUpperCase()
const { data } = await useFetch<DuelState>(`/api/duels/${code}`)
const initial = data.value
if (!initial) throw createError({ statusCode: 404, statusMessage: 'Room duel ini tidak ada.' })

usePageMeta(`Duel ${code}`, 'Duel langsung di Glyph: dua pemain, target yang sama, skor tertinggi saat waktu habis menang.', false)
</script>

<template>
  <DuelRoom :key="initial.code" :initial />
</template>
