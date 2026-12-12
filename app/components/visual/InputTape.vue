<script setup lang="ts">
import { computed } from 'vue'
import type { DfaStatus } from '#shared/types/automaton'
import PixelGlyph from '~/components/ui/PixelGlyph.vue'

const props = defineProps<{ word: string, head: number, status: DfaStatus }>()

const CARET_TONES: Readonly<Record<DfaStatus, string>> = {
  reading: 'text-pink',
  accepted: 'text-ok',
  rejected: 'text-bad',
}

const cells = computed(() => [...props.word].map((symbol, position) => ({
  position,
  symbol,
  tone: position < props.head ? 'bg-canvas text-mute' : 'bg-surface text-ink',
})))
</script>

<template>
  <figure class="flex flex-col gap-2">
    <figcaption class="subhead">
      Pita input
    </figcaption>
    <div class="overflow-x-auto pb-2">
      <div class="inline-flex flex-col gap-1">
        <ol class="flex">
          <li
            v-for="cell in cells"
            :key="cell.position"
            class="-ml-px flex size-9 items-center justify-center border border-line-strong font-mono transition-colors duration-300 first:ml-0"
            :class="cell.tone"
          >
            {{ cell.symbol }}
          </li>
          <li class="-ml-px flex size-9 items-center justify-center border border-dashed border-line-strong font-mono text-mute first:ml-0">
            <span aria-hidden="true">⊣</span><span class="sr-only">akhir input</span>
          </li>
        </ol>
        <div
          class="flex size-9 items-center justify-center transition-transform duration-300 ease-out"
          :class="CARET_TONES[status]"
          :style="{ transform: `translateX(calc(${head} * (100% - 1px)))` }"
        >
          <PixelGlyph name="caret" class="h-2.5 w-4" />
        </div>
      </div>
    </div>
  </figure>
</template>
