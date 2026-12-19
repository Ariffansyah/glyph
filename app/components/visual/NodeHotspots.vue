<script setup lang="ts">
import { STAGE_SIZE } from '~/utils/geometry'

defineProps<{ points: readonly { id: string, x: number, y: number }[], action: string }>()
const emit = defineEmits<{ select: [id: string] }>()
</script>

<template>
  <div class="absolute inset-0">
    <button
      v-for="point in points"
      :key="point.id"
      type="button"
      class="hotspot"
      :style="{ left: `${(point.x / STAGE_SIZE.width) * 100}%`, top: `${(point.y / STAGE_SIZE.height) * 100}%` }"
      :aria-label="`${action} ${point.id}`"
      :title="`${action} ${point.id}`"
      @click="emit('select', point.id)"
    />
  </div>
</template>
