<script setup lang="ts" generic="TFrame">
import { toRef, useId } from 'vue'
import type { StepSnapshot } from '#shared/types/step'
import { useSimulation } from '~/composables/useSimulation'
import ControlBar from './ControlBar.vue'
import StepTimeline from './StepTimeline.vue'

const props = defineProps<{ steps: readonly StepSnapshot<TFrame>[], title: string }>()

defineSlots<{
  input: () => unknown
  stage: (scope: { step: StepSnapshot<TFrame> }) => unknown
  inspector: (scope: { step: StepSnapshot<TFrame> }) => unknown
}>()

const { index, speed, current, playing, seek, toggle } = useSimulation(toRef(() => props.steps))
const headingId = useId()
const inputId = useId()
</script>

<template>
  <div class="grid items-start gap-4 lg:grid-cols-[19rem_minmax(0,1fr)] xl:grid-cols-[19rem_minmax(0,1fr)_21rem]">
    <a :href="`#${inputId}`" class="control lg:hidden">
      Ganti datanya
    </a>
    <div :id="inputId" class="order-last scroll-mt-4 lg:order-none">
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
          @reset="seek(0)"
          @back="seek(index - 1)"
          @forward="seek(index + 1)"
        />
        <StepTimeline :steps :active="index" @seek="seek" />
      </template>
      <p v-else class="rounded-md border border-dashed border-line-strong p-6 text-sm leading-6 text-mute">
        Belum ada yang bisa diputar karena masukannya masih salah. Betulin baris yang disebut di panel masukan, atau pilih salah satu contoh.
      </p>
    </section>
    <div v-if="current" class="lg:col-span-2 xl:col-span-1">
      <slot name="inspector" :step="current" />
    </div>
  </div>
</template>
