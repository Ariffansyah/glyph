<script setup lang="ts">
import type { NuxtError } from '#app'
import { clearError } from '#imports'
import GlyphMascot from '~/components/ui/GlyphMascot.vue'

defineProps<{ error: NuxtError }>()
</script>

<template>
  <main class="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-4 px-4">
    <p class="flex items-center gap-3 font-pixel text-blush">
      <GlyphMascot mood="think" />
      {{ error.statusCode }}
    </p>
    <h1 class="text-2xl font-semibold text-ink">
      {{ error.statusCode === 404 ? 'Halaman tidak ditemukan' : 'Terjadi kesalahan' }}
    </h1>
    <p class="text-mute">
      {{ error.statusMessage || error.message }}
    </p>
    <button type="button" class="control self-start" @click="clearError({ redirect: '/belajar' })">
      Kembali ke peta belajar
    </button>
  </main>
</template>
