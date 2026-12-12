<script setup lang="ts">
import { NuxtLink } from '#components'
import { useNextStep } from '~/composables/useNextStep'
import { useProgress } from '~/composables/useProgress'

const { completed } = useProgress()
const next = useNextStep()
</script>

<template>
  <div v-if="next" class="flex flex-col gap-4 rounded-lg border border-pink/40 bg-pink/5 p-5 sm:flex-row sm:items-center sm:justify-between">
    <div class="flex flex-col gap-1">
      <p class="text-sm text-mute">
        Langkah berikutnya
      </p>
      <p class="text-xl font-semibold text-ink">
        {{ next.title }}
      </p>
      <p class="text-sm text-mute">
        {{ next.track.title }} · {{ next.kind }} · {{ next.xp }} XP
      </p>
    </div>
    <NuxtLink :to="next.to" class="control control-primary">
      {{ completed.size === 0 ? 'Mulai dari sini' : 'Lanjutkan' }}
    </NuxtLink>
  </div>
  <p v-else class="rounded-lg border border-ok/40 bg-ok/5 p-5 leading-7 text-ink">
    Semua langkah sudah selesai. Coba simulator dengan graf buatanmu sendiri, atau ulangi lab untuk mendapat soal baru.
  </p>
</template>
