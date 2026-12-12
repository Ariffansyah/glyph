<script setup lang="ts">
import { NuxtLink } from '#components'

defineProps<{ trail: readonly { label: string, to?: string }[] }>()
</script>

<template>
  <nav aria-label="Jejak halaman">
    <ol class="flex flex-wrap items-center gap-2 text-sm text-mute">
      <template v-for="(step, position) in trail" :key="step.label">
        <li v-if="position > 0" aria-hidden="true">
          /
        </li>
        <li>
          <NuxtLink v-if="step.to" :to="step.to" class="transition-colors hover:text-ink">
            {{ step.label }}
          </NuxtLink>
          <template v-else>
            {{ step.label }}
          </template>
        </li>
      </template>
    </ol>
  </nav>
</template>
