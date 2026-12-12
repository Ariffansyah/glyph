<script setup lang="ts">
import { computed } from 'vue'
import type { DuelPlayer } from '#shared/types/duel'

const props = defineProps<{ player: DuelPlayer, total: number, progress: number, end?: boolean }>()

const percent = computed(() => Math.floor((100 * props.player.matched) / Math.max(props.total, 1)))
</script>

<template>
  <div class="flex flex-col gap-2" :class="{ 'sm:items-end sm:text-right': end }">
    <p class="flex items-center gap-2 text-sm font-semibold" :class="player.you ? 'text-pink' : 'text-ink'">
      <span class="size-2 shrink-0 rounded-full" :class="player.online ? 'bg-ok' : 'bg-line-strong'" aria-hidden="true" />
      <span>{{ player.username }}<span v-if="player.you" class="text-mute"> (kamu)</span></span>
      <span class="sr-only">{{ player.online ? 'online' : 'offline' }}</span>
    </p>
    <p class="font-pixel text-3xl text-blush">
      {{ player.score }}
    </p>
    <p class="font-mono text-xs text-mute">
      Kiriman terbaik: {{ percent }}% cocok · ukuran {{ player.size || '–' }}
    </p>
    <div class="h-1.5 w-full max-w-56 overflow-hidden rounded-full bg-line" aria-hidden="true">
      <div class="h-full rounded-full bg-pink transition-[width] duration-500 ease-out" :style="{ width: `${progress}%` }" />
    </div>
    <p class="text-xs text-mute">
      Pratinjau sekarang {{ progress }}%
    </p>
  </div>
</template>
