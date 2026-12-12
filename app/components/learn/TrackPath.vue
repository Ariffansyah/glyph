<script setup lang="ts">
import { computed } from 'vue'
import { NuxtLink } from '#components'
import type { Track } from '#shared/types/course'
import { useNextStep } from '~/composables/useNextStep'
import { useProgress } from '~/composables/useProgress'
import { trackSprites } from '~/utils/pixelSprites'
import { trackStatus } from '~/utils/trackSteps'
import PixelGlyph from '~/components/ui/PixelGlyph.vue'
import PixelSprite from '~/components/ui/PixelSprite.vue'
import TrackBadge from './TrackBadge.vue'

const props = defineProps<{ track: Track, number: number }>()

const { completed } = useProgress()
const status = computed(() => trackStatus(props.track, completed.value))
const next = useNextStep()
</script>

<template>
  <section :id="`topik-${track.topic}`" class="grid scroll-mt-6 gap-6 border-t border-line pt-8 md:grid-cols-[10rem_minmax(0,1fr)]" :aria-labelledby="`judul-${track.topic}`">
    <div class="flex items-start gap-4 md:flex-col">
      <PixelSprite :sprite="trackSprites[track.topic]" class="aspect-[18/11] w-36" />
      <p class="flex items-center gap-2 text-xs text-mute">
        <TrackBadge :topic="track.topic" :label="track.label" :earned="status.earned" class="size-6" />
        {{ status.doneCount }}/{{ status.steps.length }} selesai
      </p>
    </div>
    <div class="flex min-w-0 flex-col gap-4">
      <div class="flex flex-col gap-2">
        <h2 :id="`judul-${track.topic}`" class="text-xl font-semibold text-ink">
          <span class="font-mono text-mute">{{ number }}.</span> {{ track.title }}
        </h2>
        <p class="max-w-2xl text-sm leading-6 text-mute">
          {{ track.summary }}
        </p>
      </div>
      <ol class="path">
        <li v-for="step in status.steps" :key="step.itemId" :class="{ 'is-done': step.done, 'is-next': step.itemId === next?.itemId }">
          <NuxtLink :to="step.to" class="path-link">
            <span class="path-marker" aria-hidden="true">
              <PixelGlyph :name="step.icon" class="size-3.5" />
            </span>
            <span class="flex min-w-0 flex-1 flex-col">
              <span class="truncate font-semibold text-ink">{{ step.title }}</span>
              <span class="text-xs text-mute">{{ step.kind }}</span>
            </span>
            <span class="font-mono text-xs" :class="step.done ? 'text-ok' : 'text-mute'">
              {{ step.done ? 'selesai' : `${step.xp} XP` }}
            </span>
          </NuxtLink>
        </li>
      </ol>
    </div>
  </section>
</template>
