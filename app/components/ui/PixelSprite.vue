<script setup lang="ts">
import { computed } from 'vue'
import type { PixelSprite } from '~/utils/pixelSprites'

const props = withDefaults(defineProps<{ sprite: PixelSprite, priority?: boolean }>(), { priority: false })

const frameStyle = computed(() => ({
  'aspectRatio': `${props.sprite.width} / ${props.sprite.height}`,
  '--frames': props.sprite.frames,
  '--duration': `${props.sprite.seconds}s`,
}))
</script>

<template>
  <span class="pixel-sprite" :class="{ 'pixel-loop': sprite.loop }" :style="frameStyle">
    <img
      :src="sprite.src"
      :width="sprite.width * sprite.frames"
      :height="sprite.height"
      alt=""
      :fetchpriority="priority ? 'high' : 'auto'"
    >
  </span>
</template>
