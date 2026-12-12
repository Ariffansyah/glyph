<script setup lang="ts">
import { useId } from 'vue'
import type { StepSnapshot } from '#shared/types/step'
import { stepKinds } from '~/utils/tones'

defineProps<{ step: StepSnapshot<unknown> }>()

const headingId = useId()
</script>

<template>
  <aside class="panel flex flex-col gap-5" :aria-labelledby="headingId">
    <div class="flex flex-col gap-2" aria-live="polite">
      <div class="flex items-center justify-between gap-3">
        <h2 :id="headingId" class="panel-title">
          Langkah {{ step.id }}
        </h2>
        <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-mute">
          <span class="size-2 rounded-sm" :class="stepKinds[step.kind].swatch" aria-hidden="true" />
          {{ stepKinds[step.kind].label }}
        </span>
      </div>
      <p class="text-lg font-semibold">
        {{ step.label }}
      </p>
      <p class="text-sm leading-6 text-mute">
        {{ step.note }}
      </p>
    </div>
    <dl class="grid grid-cols-3 divide-x divide-line border-y border-line">
      <div v-for="metric in step.metrics" :key="metric.label" class="flex flex-col gap-1 px-3 py-2.5 first:pl-0">
        <dt class="text-xs text-mute">
          {{ metric.label }}
        </dt>
        <dd class="font-mono text-base text-ink">
          {{ metric.value }}
        </dd>
      </div>
    </dl>
    <slot />
  </aside>
</template>
