<script setup lang="ts">
import { tracksByTopic } from '#shared/course/catalog'
import TrackPath from '~/components/learn/TrackPath.vue'
</script>

<template>
  <div class="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,5fr)]">
    <section class="flex flex-col gap-2" aria-labelledby="judul-isi-topik">
      <h2 id="judul-isi-topik" class="heading-lg">
        Isi setiap topik
      </h2>
      <p class="leading-7 text-ink">
        Urutannya selalu sama: dua pelajaran pendek, lab hitung, latihan prediksi, studi kasus, lalu tantangan kode. Ini jalur BFS, topik pertama. Setiap langkah yang selesai memberi XP sekali.
      </p>
    </section>
    <TrackPath :track="tracksByTopic.bfs" :number="1" />
  </div>
</template>
