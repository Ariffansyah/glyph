<script setup lang="ts">
import { computed } from 'vue'
import type { LeaderboardEntry } from '#shared/types/course'

const props = defineProps<{ entries: readonly LeaderboardEntry[], viewer?: string }>()

const rows = computed(() => props.entries.map((entry, position) => ({ ...entry, rank: position + 1, isViewer: entry.username === props.viewer })))
</script>

<template>
  <table class="data-table panel">
    <thead>
      <tr>
        <th scope="col">
          Peringkat
        </th>
        <th scope="col">
          Pelajar
        </th>
        <th scope="col">
          XP
        </th>
        <th scope="col">
          Langkah selesai
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="row in rows" :key="row.username" :class="row.isViewer ? 'text-pink' : 'text-ink'">
        <td>{{ row.rank }}</td>
        <th scope="row">
          {{ row.username }}<span v-if="row.isViewer" class="text-mute"> (kamu)</span>
        </th>
        <td>{{ row.xp }}</td>
        <td>{{ row.items }}</td>
      </tr>
    </tbody>
  </table>
</template>
