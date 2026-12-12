<script setup lang="ts">
import { XP } from '#shared/course/catalog'
import type { LeaderboardEntry } from '#shared/types/course'
import { useFetch, useUserSession } from '#imports'
import LeaderboardTable from '~/components/account/LeaderboardTable.vue'
import { usePageMeta } from '~/composables/usePageMeta'

usePageMeta('Peringkat', 'Dua puluh pelajar Glyph dengan XP tertinggi dari pelajaran, lab hitung, latihan, studi kasus, tantangan kode, dan battle.')

const { user } = useUserSession()
const { data: entries, error } = await useFetch<LeaderboardEntry[]>('/api/leaderboard', { default: () => [] })
</script>

<template>
  <section class="mx-auto flex max-w-3xl flex-col gap-5" aria-labelledby="judul-peringkat">
    <div class="flex flex-col gap-2">
      <h1 id="judul-peringkat" class="heading-xl">
        Peringkat
      </h1>
      <p class="leading-7 text-mute">
        Dua puluh pelajar dengan XP tertinggi. Pelajaran memberi {{ XP.lesson }} XP, lab hitung {{ XP.trace }} XP, latihan yang lulus {{ XP.quiz }} XP, studi kasus {{ XP.case }} XP, tantangan kode {{ XP.challenge }} XP, dan battle yang cocok 100% {{ XP.battle }} XP. Setiap langkah hanya dihitung sekali.
      </p>
    </div>
    <p v-if="error" role="alert" class="rounded-md border border-bad/70 bg-bad/10 p-4 text-sm text-ink">
      Peringkat gagal dimuat. Muat ulang halaman untuk mencoba lagi.
    </p>
    <p v-else-if="entries.length === 0" class="panel text-sm leading-6 text-mute">
      Belum ada yang mengumpulkan XP. Selesaikan satu pelajaran untuk muncul di sini.
    </p>
    <LeaderboardTable v-else :entries :viewer="user?.username" />
  </section>
</template>
