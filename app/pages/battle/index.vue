<script setup lang="ts">
import { battles } from '#shared/battles/catalog'
import type { BattleStats } from '#shared/types/battle'
import { useFetch, useUserSession } from '#imports'
import { usePageMeta } from '~/composables/usePageMeta'
import BattleCard from '~/components/battle/BattleCard.vue'
import DuelLobby from '~/components/duel/DuelLobby.vue'
import GlyphMascot from '~/components/ui/GlyphMascot.vue'

usePageMeta('Battle', 'Duel langsung melawan pemain lain: rancang graf atau DFA sampai hasil mesinnya sama dengan target, secepat dan sekecil mungkin.')

const RULES = [
  { title: 'Rancang', text: 'Tulis graf atau DFA dengan format yang sama seperti simulator.' },
  { title: 'Cocokkan', text: 'Mesin menjalankan rancanganmu setiap kamu mengetik. Hasilnya dibandingkan dengan target, titik demi titik atau string demi string.' },
  { title: 'Hemat', text: 'Cocok 100% bernilai 600. Bonus sampai 400 jika ukurannya sekecil par. Server menjalankan ulang setiap kiriman, jadi skornya tidak bisa dipalsukan.' },
] as const

const { loggedIn } = useUserSession()
const { data: stats } = await useFetch<Record<string, BattleStats>>('/api/battles', { default: () => ({}), watch: [loggedIn] })
</script>

<template>
  <div class="flex flex-col gap-10">
    <section class="flex flex-col gap-6" aria-labelledby="judul-battle">
      <div class="flex items-start gap-4">
        <GlyphMascot mood="idle" />
        <div class="flex flex-col gap-2">
          <h1 id="judul-battle" class="heading-xl">
            Battle
          </h1>
          <p class="max-w-2xl leading-7 text-mute">
            Seperti CSS Battle, tetapi yang kamu tulis adalah graf atau DFA. Buat rancangan yang membuat mesin Glyph menghasilkan target dengan ukuran sekecil mungkin. Adu langsung melawan pemain lain, atau latihan dulu sendirian.
          </p>
        </div>
      </div>
      <ol class="grid gap-4 md:grid-cols-3">
        <li v-for="(rule, position) in RULES" :key="rule.title" class="flex gap-3 rounded-lg border border-line p-4">
          <span class="route-marker" aria-hidden="true">{{ position + 1 }}</span>
          <div class="flex flex-col gap-1">
            <p class="subhead">
              {{ rule.title }}
            </p>
            <p class="text-sm leading-6 text-mute">
              {{ rule.text }}
            </p>
          </div>
        </li>
      </ol>
    </section>
    <DuelLobby />
    <div class="flex flex-col gap-2">
      <h2 class="heading-lg">
        Latihan sendiri
      </h2>
      <p class="max-w-2xl leading-7 text-mute">
        Sembilan target yang sama dengan duel. Setiap battle punya papan skor sendiri, dan skor dari duel juga masuk ke sini.
      </p>
    </div>
    <ul class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      <li v-for="battle in battles" :key="battle.id">
        <BattleCard :battle :stats="stats[battle.id] ?? { players: 0, top: null, best: null }" />
      </li>
    </ul>
  </div>
</template>
