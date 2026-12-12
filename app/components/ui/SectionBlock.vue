<script setup lang="ts">
import { useId } from 'vue'

defineProps<{ title: string, caption?: string }>()

const headingId = useId()
</script>

<template>
  <section class="flex flex-col gap-2" :aria-labelledby="headingId">
    <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
      <h3 :id="headingId" class="subhead">
        {{ title }}
      </h3>
      <p v-if="caption" class="text-xs text-mute">
        {{ caption }}
      </p>
    </div>
    <slot />
  </section>
</template>
