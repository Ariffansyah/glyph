<script setup lang="ts">
import { computed, ref } from 'vue'
import { battleTotal, isSolved } from '#shared/battles/evaluate'
import type { Battle, BattleBoard } from '#shared/types/battle'
import { useUserSession } from '#imports'

const props = defineProps<{ battle: Battle, board: BattleBoard | null | undefined }>()

const { user } = useUserSession()
const opened = ref<string | null>(null)
const total = battleTotal(props.battle)

const rows = computed(() => (props.board?.top ?? []).map(entry => ({
  ...entry,
  percent: Math.floor((100 * entry.matched) / total),
  isViewer: entry.username === user.value?.username,
})))
const mineOutside = computed(() => {
  const mine = props.board?.mine
  return mine && !rows.value.some(row => row.isViewer) ? mine : null
})
const solved = computed(() => props.board?.mine !== null && props.board?.mine !== undefined && isSolved(props.board.mine.score))

function toggle(username: string): void {
  opened.value = opened.value === username ? null : username
}
</script>

<template>
  <section class="flex flex-col gap-4" aria-labelledby="judul-papan">
    <div class="flex flex-wrap items-baseline justify-between gap-2">
      <h2 id="judul-papan" class="panel-title">
        Papan skor
      </h2>
      <p class="text-xs text-mute">
        {{ board?.players ?? 0 }} pemain
      </p>
    </div>
    <p v-if="rows.length === 0" class="text-sm leading-6 text-mute">
      Belum ada yang mengirim skor. Jadilah yang pertama.
    </p>
    <div v-else class="overflow-x-auto">
      <table class="data-table">
        <thead>
          <tr>
            <th scope="col">
              #
            </th>
            <th scope="col">
              Pemain
            </th>
            <th scope="col">
              Skor
            </th>
            <th scope="col">
              Ukuran
            </th>
            <th scope="col">
              Cocok
            </th>
            <th v-if="solved" scope="col">
              <span class="sr-only">Solusi</span>
            </th>
          </tr>
        </thead>
        <tbody>
          <template v-for="row in rows" :key="row.username">
            <tr :class="row.isViewer ? 'text-pink' : 'text-ink'">
              <td>{{ row.rank }}</td>
              <th scope="row">
                {{ row.username }}<span v-if="row.isViewer" class="text-mute"> (kamu)</span>
              </th>
              <td>{{ row.score }}</td>
              <td>{{ row.size }}</td>
              <td>{{ row.percent }}%</td>
              <td v-if="solved">
                <button
                  v-if="row.source"
                  type="button"
                  class="text-xs font-semibold text-blush underline decoration-blush/50 underline-offset-4 hover:decoration-blush"
                  :aria-expanded="opened === row.username"
                  @click="toggle(row.username)"
                >
                  {{ opened === row.username ? 'Tutup' : 'Lihat' }}
                </button>
              </td>
            </tr>
            <tr v-if="opened === row.username && row.source">
              <td colspan="6">
                <pre class="code-block whitespace-pre"><code>{{ row.source }}</code></pre>
              </td>
            </tr>
          </template>
          <tr v-if="mineOutside" class="text-pink">
            <td>{{ mineOutside.rank }}</td>
            <th scope="row">
              {{ user?.username }}<span class="text-mute"> (kamu)</span>
            </th>
            <td>{{ mineOutside.score }}</td>
            <td>{{ mineOutside.size }}</td>
            <td>{{ Math.floor((100 * mineOutside.matched) / total) }}%</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="text-xs leading-5 text-mute">
      Skor sama diurutkan menurut siapa yang lebih dulu mengirim. {{ solved ? 'Kamu sudah cocok 100%, jadi solusi pemain lain terbuka.' : 'Solusi pemain lain terbuka setelah rancanganmu cocok 100%.' }}
    </p>
  </section>
</template>
