<script setup lang="ts">
import { tracks } from '#shared/course/catalog'
import NextStep from '~/components/learn/NextStep.vue'
import ProgressPanel from '~/components/learn/ProgressPanel.vue'
import TrackPath from '~/components/learn/TrackPath.vue'
import GlyphMascot from '~/components/ui/GlyphMascot.vue'
import { usePageMeta } from '~/composables/usePageMeta'

usePageMeta('Peta belajar', 'Belajar BFS, DFS, Dijkstra, Prim, dan DFA lewat pelajaran singkat, lab hitung, latihan prediksi, studi kasus, dan tantangan kode. Gratis dan berbahasa Indonesia.')
</script>

<template>
  <div class="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_19rem]">
    <div class="flex min-w-0 flex-col gap-10">
      <section class="flex flex-col gap-6" aria-labelledby="judul-peta">
        <div class="flex items-start gap-4">
          <GlyphMascot mood="idle" />
          <div class="flex flex-col gap-2">
            <h1 id="judul-peta" class="heading-xl">
              Peta belajar
            </h1>
            <p class="max-w-2xl leading-7 text-mute">
              Lima topik, enam langkah per topik: baca pelajarannya, jalankan algoritmanya dengan tanganmu di lab hitung, tebak langkahnya di latihan, pakai untuk masalah nyata di studi kasus, lalu tulis kodenya sendiri.
            </p>
          </div>
        </div>
        <NextStep />
      </section>
      <TrackPath v-for="(track, position) in tracks" :key="track.topic" :track :number="position + 1" />
    </div>
    <ProgressPanel class="lg:sticky lg:top-6" />
  </div>
</template>
