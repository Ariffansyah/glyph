<script setup lang="ts">
import { computed } from 'vue'
import { NuxtLink } from '#components'
import { itemIds } from '#shared/course/catalog'
import type { Lesson, Track } from '#shared/types/course'
import { useAction } from '~/composables/useAction'
import { useProgress } from '~/composables/useProgress'
import { nextStepAfter } from '~/utils/trackSteps'

const props = defineProps<{ track: Track, lesson: Lesson }>()

const { completed, loggedIn, claim } = useProgress()
const { pending, failed, message, run } = useAction()
const itemId = computed(() => itemIds.lesson(props.lesson))
const done = computed(() => completed.value.has(itemId.value))
const next = computed(() => nextStepAfter(props.track, itemId.value))

function complete(): Promise<void> {
  return run(async () => {
    const { gained } = await claim<{ gained: number }>('/api/progress/lesson', { lessonId: props.lesson.id })
    return `Pelajaran selesai. +${gained} XP`
  })
}
</script>

<template>
  <footer class="flex flex-wrap items-center gap-3 border-t border-line pt-5">
    <button v-if="loggedIn" type="button" class="control" :disabled="done || pending" @click="complete">
      {{ done ? 'Sudah selesai' : 'Tandai selesai' }}
    </button>
    <p v-else class="text-sm text-mute">
      <NuxtLink to="/masuk" class="link">
        Masuk
      </NuxtLink>
      agar XP pelajaran ini tersimpan.
    </p>
    <p v-if="message" role="status" class="text-sm" :class="failed ? 'text-bad' : 'text-ok'">
      {{ message }}
    </p>
    <NuxtLink v-if="next" :to="next.to" class="control control-primary sm:ml-auto">
      Lanjut: {{ next.title }}
    </NuxtLink>
  </footer>
</template>
