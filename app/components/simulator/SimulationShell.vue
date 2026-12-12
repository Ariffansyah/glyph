<script setup lang="ts" generic="TFrame">
import { toRef, useId } from 'vue'
import type { StepSnapshot } from '#shared/types/step'
import { useSimulation } from '~/composables/useSimulation'
import ControlBar from './ControlBar.vue'
import StepTimeline from './StepTimeline.vue'

const props = defineProps<{ steps: readonly StepSnapshot<TFrame>[], title: string }>()

const slots = defineSlots<{
  input?: () => unknown
  stage: (scope: { step: StepSnapshot<TFrame> }) => unknown
  inspector: (scope: { step: StepSnapshot<TFrame> }) => unknown
}>()

const LAYOUTS = {
  workspace: { grid: 'lg:grid-cols-[19rem_minmax(0,1fr)] xl:grid-cols-[19rem_minmax(0,1fr)_21rem]', inspector: 'lg:col-span-2 xl:col-span-1' },
  embedded: { grid: 'xl:grid-cols-[minmax(0,1fr)_21rem]', inspector: '' },
}

const { index, speed, current, playing, seek, toggle, forward, back, reset } = useSimulation(toRef(() => props.steps))
const headingId = useId()
const layout = slots.input ? LAYOUTS.workspace : LAYOUTS.embedded
</script>

<template>
  <div class="grid items-start gap-4" :class="layout.grid">
    <div v-if="slots.input" class="order-last lg:order-none">
      <slot name="input" />
    </div>
    <section class="panel flex min-w-0 flex-col gap-5" :aria-labelledby="headingId">
      <h2 :id="headingId" class="panel-title">
        {{ title }}
      </h2>
      <template v-if="current">
        <slot name="stage" :step="current" />
        <ControlBar
          v-model:speed="speed"
          :position="index"
          :total="steps.length"
          :playing
          @toggle="toggle"
          @reset="reset"
          @back="back"
          @forward="forward"
        />
        <StepTimeline :steps :active="index" @seek="seek" />
      </template>
      <p v-else class="rounded-md border border-dashed border-line-strong p-6 text-sm leading-6 text-mute">
        Belum ada langkah untuk diputar karena masukan masih salah. Perbaiki baris yang disebut di panel masukan, atau pilih salah satu contoh siap pakai.
      </p>
    </section>
    <div v-if="current" :class="layout.inspector">
      <slot name="inspector" :step="current" />
    </div>
  </div>
</template>
