<script setup lang="ts">
import type { CaseVerdict } from '#shared/types/studyCase'
import CelebrateMascot from '~/components/ui/CelebrateMascot.vue'

defineProps<{ verdict: CaseVerdict, insight: string, note: string }>()
</script>

<template>
  <div class="flex items-start gap-4 rounded-md border p-4" :class="verdict.solved ? 'border-ok/60 bg-ok/5' : 'border-bad/60 bg-bad/5'">
    <CelebrateMascot :key="verdict.detail" :won="verdict.solved" />
    <div class="flex min-w-0 flex-col gap-2">
      <p class="font-semibold" :class="verdict.solved ? 'text-ok' : 'text-bad'">
        {{ verdict.title }}
      </p>
      <p class="text-sm leading-6 text-ink">
        {{ verdict.detail }}
      </p>
      <p v-if="verdict.solved" class="text-sm leading-6 text-mute">
        {{ insight }}
      </p>
      <p v-if="note" class="text-sm font-semibold text-blush">
        {{ note }}
      </p>
      <slot />
    </div>
  </div>
</template>
