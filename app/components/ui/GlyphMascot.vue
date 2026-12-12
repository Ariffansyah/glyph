<script setup lang="ts">
type Mood = 'idle' | 'happy' | 'think' | 'shy' | 'wave' | 'cheer'

defineProps<{ mood: Mood }>()

const LAST_FRAME = 8
const FRAMES: Readonly<Record<Mood, number>> = { idle: 0, happy: 1, think: 2, shy: 3, wave: 0, cheer: 7 }
const MOTION: Readonly<Partial<Record<Mood, string>>> = { idle: 'mascot-blink', wave: 'mascot-wave', cheer: 'mascot-cheer' }
</script>

<template>
  <span
    :key="mood"
    class="mascot"
    :class="MOTION[mood]"
    :style="{ backgroundPositionX: `${(FRAMES[mood] * 100) / LAST_FRAME}%` }"
    aria-hidden="true"
  />
</template>
