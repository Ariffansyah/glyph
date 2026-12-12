<script setup lang="ts">
import { NuxtLink } from '#components'
import { battles } from '#shared/battles/catalog'
import BattleCard from '~/components/battle/BattleCard.vue'

const FEATURED = ['lampu-tangga', 'rute-ambulans', 'patroli-malam']

const featured = battles.filter(battle => FEATURED.includes(battle.id))
</script>

<template>
  <section class="flex flex-col gap-6" aria-labelledby="judul-battle-landing">
    <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div class="flex max-w-2xl flex-col gap-2">
        <h2 id="judul-battle-landing" class="heading-lg">
          Battle: duel langsung melawan pemain lain
        </h2>
        <p class="leading-7 text-ink">
          Seperti CSS Battle, tetapi kodenya graf dan DFA. Dua pemain mendapat target yang sama pada saat yang sama: tulis rancangan yang membuat mesin Glyph menghasilkan target, pangkas sampai sekecil mungkin, dan cetak skor tertinggi sebelum waktu habis. Atau latihan dulu pada sembilan target ini.
        </p>
      </div>
      <NuxtLink to="/battle" class="control control-primary self-start lg:self-auto">
        Cari lawan
      </NuxtLink>
    </div>
    <ul class="grid gap-6 md:grid-cols-3">
      <li v-for="battle in featured" :key="battle.id">
        <BattleCard :battle />
      </li>
    </ul>
  </section>
</template>
