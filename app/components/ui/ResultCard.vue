<script setup lang="ts">
import { NuxtLink } from '#components'
import type { Outcome } from '~/utils/outcome'
import CelebrateMascot from './CelebrateMascot.vue'

defineProps<{ outcome: Outcome, retryLabel: string }>()
const emit = defineEmits<{ restart: [] }>()
</script>

<template>
  <section role="status" class="panel flex flex-col items-start gap-4">
    <CelebrateMascot :won="outcome.passed" />
    <p class="text-sm font-semibold" :class="outcome.passed ? 'text-ok' : 'text-bad'">
      {{ outcome.passed ? 'Lulus' : 'Belum lulus' }}
    </p>
    <h2 class="text-3xl font-semibold text-ink">
      {{ outcome.score }}/{{ outcome.total }} benar
    </h2>
    <p class="text-mute">
      {{ outcome.note }}
    </p>
    <div class="flex flex-wrap gap-2">
      <button type="button" class="control control-primary" @click="emit('restart')">
        {{ retryLabel }}
      </button>
      <NuxtLink to="/belajar" class="control">
        Kembali ke peta
      </NuxtLink>
    </div>
  </section>
</template>
