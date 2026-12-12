<script setup lang="ts">
import { NuxtLink } from '#components'
import { tracks } from '#shared/course/catalog'
import { trackSprites } from '~/utils/pixelSprites'
import PixelSprite from '~/components/ui/PixelSprite.vue'
</script>

<template>
  <section class="flex flex-col gap-8" aria-labelledby="judul-topik">
    <div class="flex max-w-2xl flex-col gap-2">
      <h2 id="judul-topik" class="heading-lg">
        Urutan topik
      </h2>
      <p class="leading-7 text-ink">
        BFS dan DFS sama-sama menjelajah graf, hanya urutan kunjungannya yang berbeda. Dijkstra menambahkan bobot sisi, Prim memakai bobot itu untuk menyambung semua simpul, lalu DFA berpindah dari graf ke automata.
      </p>
    </div>
    <ol class="route">
      <li v-for="(track, order) in tracks" :key="track.topic" class="flex flex-col gap-3">
        <NuxtLink :to="`/belajar#topik-${track.topic}`" class="group flex flex-col gap-3">
          <PixelSprite :sprite="trackSprites[track.topic]" class="w-full max-w-[216px]" />
          <span class="route-stop">
            <span class="route-marker">{{ order + 1 }}</span>
          </span>
          <span class="font-semibold text-ink transition-colors group-hover:text-pink">{{ track.title }}</span>
        </NuxtLink>
        <p class="text-sm leading-6 text-mute">
          {{ track.summary }}
        </p>
      </li>
    </ol>
  </section>
</template>
