<script setup lang="ts">
import LandingBattle from '~/components/landing/LandingBattle.vue'
import LandingCase from '~/components/landing/LandingCase.vue'
import LandingCompare from '~/components/landing/LandingCompare.vue'
import LandingHero from '~/components/landing/LandingHero.vue'
import LandingSteps from '~/components/landing/LandingSteps.vue'
import LandingTopics from '~/components/landing/LandingTopics.vue'
import LandingTrust from '~/components/landing/LandingTrust.vue'
import LandingTry from '~/components/landing/LandingTry.vue'
import { useHead } from '#imports'
import { usePageMeta, useSiteOrigin } from '~/composables/usePageMeta'
import { jsonLd, landingSchema } from '~/utils/structuredData'

usePageMeta('Belajar algoritma graf langkah demi langkah', 'Belajar BFS, DFS, Dijkstra, Prim, dan DFA lewat simulasi, lab hitung, latihan prediksi, studi kasus nyata, tantangan kode, dan duel langsung. Gratis dan berbahasa Indonesia.')
useHead({ script: [{ type: 'application/ld+json', innerHTML: jsonLd(landingSchema(useSiteOrigin())) }] })
</script>

<template>
  <div class="flex flex-col pt-6 pb-10">
    <LandingHero />
    <LandingTry class="mt-20" />
    <LandingCompare class="mt-24" />
    <LandingCase class="mt-24" />
    <LandingBattle class="mt-24" />
    <LandingSteps class="mt-28" />
    <LandingTopics class="mt-24" />
    <LandingTrust class="mt-28 border-t border-line pt-12" />
  </div>
</template>
