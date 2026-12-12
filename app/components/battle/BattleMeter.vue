<script setup lang="ts">
import { computed } from 'vue'
import { isSolved } from '#shared/battles/evaluate'
import type { BattleResult } from '#shared/types/battle'
import CelebrateMascot from '~/components/ui/CelebrateMascot.vue'

const props = defineProps<{ result: BattleResult, par: number, sizeUnit: string }>()

const percent = computed(() => Math.floor((100 * props.result.matched) / Math.max(props.result.total, 1)))
const solved = computed(() => isSolved(props.result.score))
</script>

<template>
  <div class="flex flex-col gap-3">
    <dl class="grid grid-cols-3 divide-x divide-line border-y border-line">
      <div class="flex flex-col gap-1 py-2.5 pr-3">
        <dt class="text-xs text-mute">
          Cocok
        </dt>
        <dd class="font-mono text-base" :class="solved ? 'text-ok' : 'text-ink'">
          {{ percent }}%
        </dd>
      </div>
      <div class="flex flex-col gap-1 px-3 py-2.5">
        <dt class="text-xs text-mute">
          Ukuran
        </dt>
        <dd class="font-mono text-base text-ink">
          {{ result.size }} <span class="text-xs text-mute">/ par {{ par }}</span>
        </dd>
      </div>
      <div class="flex flex-col gap-1 py-2.5 pl-3">
        <dt class="text-xs text-mute">
          Skor
        </dt>
        <dd class="font-pixel text-xl text-blush">
          {{ result.score }}
        </dd>
      </div>
    </dl>
    <div class="h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
      <div class="h-full rounded-full transition-[width] duration-300 ease-out" :class="solved ? 'bg-ok' : 'bg-pink'" :style="{ width: `${percent}%` }" />
    </div>
    <div v-if="solved" class="flex items-center gap-3">
      <CelebrateMascot won />
      <p class="text-sm leading-6 text-ink">
        Cocok 100%! {{ result.size > par ? `Coba pangkas jadi ${par} ${sizeUnit} untuk skor 1000.` : 'Ukurannya sudah setara par.' }}
      </p>
    </div>
    <p v-else class="text-xs leading-5 text-mute">
      Cocok 100% memberi 600 poin plus bonus ukuran sampai 400. Sebelum cocok penuh, skor maksimal 400.
    </p>
  </div>
</template>
