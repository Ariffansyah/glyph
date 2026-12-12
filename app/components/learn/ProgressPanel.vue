<script setup lang="ts">
import { computed } from 'vue'
import { NuxtLink } from '#components'
import { tracks } from '#shared/course/catalog'
import { useUserSession } from '#imports'
import { useProgress } from '~/composables/useProgress'
import { trackStatus } from '~/utils/trackSteps'
import TrackBadge from './TrackBadge.vue'

const { user } = useUserSession()
const { progress, completed, loggedIn } = useProgress()

const statuses = computed(() => tracks.map(track => ({ track, ...trackStatus(track, completed.value) })))
const doneCount = computed(() => statuses.value.reduce((total, status) => total + status.doneCount, 0))
const totalCount = computed(() => statuses.value.reduce((total, status) => total + status.steps.length, 0))
</script>

<template>
  <aside class="flex flex-col gap-5 rounded-lg border border-line p-5" aria-labelledby="judul-progres">
    <h2 id="judul-progres" class="panel-title">
      Progres
    </h2>
    <div v-if="loggedIn" class="flex flex-col gap-1">
      <p class="text-sm text-mute">
        {{ user?.username }}
      </p>
      <p class="font-pixel text-3xl text-blush">
        {{ progress.xp }} XP
      </p>
    </div>
    <p v-else class="text-sm leading-6 text-mute">
      Semua materi bisa dipelajari tanpa akun. Masuk agar XP dan lencana tersimpan dan namamu muncul di peringkat.
    </p>
    <div class="flex flex-col gap-2">
      <p class="flex justify-between text-sm">
        <span class="text-mute">Langkah selesai</span>
        <span class="font-mono text-ink">{{ doneCount }}/{{ totalCount }}</span>
      </p>
      <div class="h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
        <div class="h-full rounded-full bg-pink transition-[width] duration-700 ease-out" :style="{ width: `${(doneCount / totalCount) * 100}%` }" />
      </div>
    </div>
    <ul class="grid grid-cols-3 gap-2" aria-label="Lencana topik">
      <li v-for="status in statuses" :key="status.track.topic" class="flex flex-col items-center gap-1.5 text-xs text-mute">
        <TrackBadge :topic="status.track.topic" :label="status.track.label" :earned="status.earned" class="size-11" />
        {{ status.track.label }}
      </li>
    </ul>
    <NuxtLink :to="loggedIn ? '/peringkat' : '/masuk'" class="control">
      {{ loggedIn ? 'Lihat peringkat' : 'Masuk atau daftar' }}
    </NuxtLink>
  </aside>
</template>
