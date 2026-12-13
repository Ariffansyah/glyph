<script setup lang="ts" generic="TTopic extends Topic">
import { useId } from 'vue'
import { tracksByTopic } from '#shared/course/catalog'
import type { Topic } from '#shared/types/topic'

defineProps<{ topics: readonly TTopic[] }>()
const mode = defineModel<TTopic>({ required: true })
const group = useId()
</script>

<template>
  <fieldset class="flex gap-1 rounded-lg border border-line bg-surface p-1">
    <legend class="sr-only">
      Pilih simulasi
    </legend>
    <label v-for="topic in topics" :key="topic">
      <input v-model="mode" type="radio" :name="group" :value="topic" class="peer sr-only">
      <span class="flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-mute sm:px-4 transition-colors hover:text-ink peer-checked:bg-pink peer-checked:text-canvas peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blush">
        {{ tracksByTopic[topic].label }}
      </span>
    </label>
  </fieldset>
</template>
