<script setup lang="ts">
import { computed } from 'vue'
import { NuxtLink } from '#components'
import { studyCases } from '#shared/cases/catalog'
import { itemIds, tracksByTopic, XP } from '#shared/course/catalog'
import { usePageMeta } from '~/composables/usePageMeta'
import { useProgress } from '~/composables/useProgress'
import { trackSprites } from '~/utils/pixelSprites'
import GlyphMascot from '~/components/ui/GlyphMascot.vue'
import PixelSprite from '~/components/ui/PixelSprite.vue'

usePageMeta('Studi kasus', 'Pakai BFS, DFS, Dijkstra, Prim, dan DFA untuk masalah nyata: rute angkot, listrik padam, kurir paket, internet desa, dan mesin minuman.')

const { completed } = useProgress()
const cards = computed(() => studyCases.map(studyCase => ({
  studyCase,
  label: tracksByTopic[studyCase.topic].label,
  done: completed.value.has(itemIds.case(studyCase)),
})))
</script>

<template>
  <div class="flex flex-col gap-10">
    <section class="flex items-start gap-4" aria-labelledby="judul-kasus">
      <GlyphMascot mood="idle" />
      <div class="flex flex-col gap-2">
        <h1 id="judul-kasus" class="heading-xl">
          Studi kasus
        </h1>
        <p class="max-w-2xl leading-7 text-mute">
          Lima masalah dari kehidupan sehari-hari, satu untuk setiap topik. Selesaikan dengan tanganmu di peta, lalu putar algoritmanya dan lihat bagaimana ia menemukan jawaban yang sama.
        </p>
      </div>
    </section>
    <ol class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      <li v-for="card in cards" :key="card.studyCase.id">
        <NuxtLink :to="`/kasus/${card.studyCase.id}`" class="group panel flex h-full flex-col gap-4 transition-colors hover:border-pink/60 focus-visible:border-pink/60">
          <PixelSprite :sprite="trackSprites[card.studyCase.topic]" class="w-full max-w-[216px]" />
          <div class="flex flex-col gap-1">
            <p class="text-xs font-semibold text-blush">
              {{ card.label }} · {{ card.studyCase.setting }}
            </p>
            <h2 class="text-lg leading-snug font-semibold text-ink transition-colors group-hover:text-pink">
              {{ card.studyCase.title }}
            </h2>
          </div>
          <p class="text-sm leading-6 text-mute">
            {{ card.studyCase.story[0] }}
          </p>
          <p class="mt-auto font-mono text-xs" :class="card.done ? 'text-ok' : 'text-mute'">
            {{ card.done ? 'selesai' : `${XP.case} XP` }}
          </p>
        </NuxtLink>
      </li>
    </ol>
  </div>
</template>
