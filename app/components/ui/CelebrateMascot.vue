<script setup lang="ts">
import { burstSprite } from '~/utils/pixelSprites'
import GlyphMascot from './GlyphMascot.vue'
import PixelSprite from './PixelSprite.vue'

defineProps<{ won: boolean }>()
</script>

<template>
  <span class="relative inline-flex shrink-0">
    <GlyphMascot :mood="won ? 'cheer' : 'think'" />
    <PixelSprite v-if="won" :sprite="burstSprite" class="pointer-events-none absolute top-1/2 left-1/2 size-[92px] -translate-1/2" />
  </span>
</template>
