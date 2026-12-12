<script setup lang="ts">
import { useXpToast } from '~/composables/useXpToast'
import { burstSprite } from '~/utils/pixelSprites'
import PixelSprite from '~/components/ui/PixelSprite.vue'

const { toasts } = useXpToast()
</script>

<template>
  <TransitionGroup tag="ul" name="toast" class="pointer-events-none fixed top-4 right-4 z-50 flex flex-col items-end gap-2" aria-live="polite">
    <li v-for="toast in toasts" :key="toast.id" class="relative">
      <PixelSprite :sprite="burstSprite" class="absolute top-1/2 right-full size-[46px] -translate-y-1/2" />
      <span class="chamfer block bg-pink px-4 py-2 font-pixel text-sm text-canvas">+{{ toast.gained }} XP</span>
    </li>
  </TransitionGroup>
</template>
