<script setup lang="ts">
import { ref } from 'vue'
import { NuxtLink } from '#components'
import { heroSprite } from '~/utils/pixelSprites'
import PixelGlyph from '~/components/ui/PixelGlyph.vue'
import PixelSprite from '~/components/ui/PixelSprite.vue'

const CHOICES = [
  { to: '/belajar/bfs/bfs-lapisan', label: 'Ajari aku BFS dari awal' },
  { to: '/battle', label: 'Aku mau duel melawan pemain lain' },
  { to: '/simulator', label: 'Aku mau mencoba simulator dulu' },
  { to: '/kasus', label: 'Algoritma ini dipakai untuk apa?' },
] as const

const paused = ref(false)
</script>

<template>
  <section aria-labelledby="judul-landing">
    <div class="relative">
      <PixelSprite :sprite="heroSprite" priority class="hero-stage" :class="{ 'is-paused': paused }" />
      <button
        type="button"
        class="control absolute top-0 left-0 motion-reduce:hidden"
        :aria-label="paused ? 'Putar animasi' : 'Jeda animasi'"
        :title="paused ? 'Putar animasi' : 'Jeda animasi'"
        @click="paused = !paused"
      >
        <PixelGlyph :name="paused ? 'play' : 'pause'" class="size-3.5" />
      </button>
    </div>
    <div class="relative mt-5">
      <p class="chamfer absolute -top-3.5 left-5 z-10 bg-pink px-3 py-1 font-pixel text-sm text-canvas sm:left-8">
        Glyph
      </p>
      <div class="chamfer bg-line-strong p-0.5">
        <div class="chamfer flex flex-col gap-8 bg-surface px-5 pt-9 pb-6 sm:px-8 sm:pb-8">
          <h1 id="judul-landing" class="max-w-5xl text-3xl leading-[1.15] font-semibold tracking-tight text-balance text-ink sm:text-5xl">
            Belajar BFS, DFS, Dijkstra, Prim, dan DFA dengan menjalankannya sendiri.
          </h1>
          <ul class="grid gap-x-10 gap-y-1 sm:grid-cols-2" aria-label="Pilih jawabanmu">
            <li v-for="(choice, position) in CHOICES" :key="choice.to">
              <NuxtLink :to="choice.to" class="group flex min-h-12 items-center gap-3 py-1.5 text-base leading-6 font-semibold text-ink transition-colors hover:text-pink focus-visible:text-pink sm:text-lg">
                <PixelGlyph
                  name="play"
                  class="size-3.5 shrink-0 text-pink transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                  :class="position === 0 ? 'opacity-100' : 'opacity-0'"
                />
                {{ choice.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
