<script setup lang="ts">
import { NuxtLink } from '#components'
</script>

<template>
  <section class="flex max-w-2xl flex-col gap-4" aria-labelledby="judul-nilai">
    <h2 id="judul-nilai" class="heading-lg">
      Cara Glyph menilai
    </h2>
    <p class="leading-7 text-ink">
      Kode tantanganmu berjalan di browser, di dalam Web Worker dengan batas 2 detik. Server tidak pernah menjalankannya. Server membuat ulang kasus uji dari seed yang sama, lalu mencocokkan hasilmu dengan jawaban mesin. Latihan dan lab hitung dinilai ulang dengan cara yang sama.
    </p>
    <p class="leading-7 text-ink">
      Setiap langkah memberi XP sekali, jadi mengulang soal yang sama tidak menaikkan peringkat. Kamu bisa belajar tanpa akun. Akun hanya menyimpan XP, lencana, dan posisimu di peringkat, dan kata sandinya disimpan sebagai hash scrypt. Glyph tidak memasang iklan atau analitik.
    </p>
    <p class="flex flex-wrap gap-x-6 gap-y-2 text-sm">
      <NuxtLink to="/masuk" class="link">
        Buat akun
      </NuxtLink>
      <NuxtLink to="/privasi" class="link">
        Baca kebijakan privasi
      </NuxtLink>
    </p>
  </section>
</template>
