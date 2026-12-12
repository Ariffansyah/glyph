<script setup lang="ts">
import { NuxtLink } from '#components'
import { useUserSession } from '#imports'
import AccountPanel from '~/components/account/AccountPanel.vue'
import { usePageMeta } from '~/composables/usePageMeta'

usePageMeta('Akun', 'Kelola sesi dan hapus akun Glyph beserta seluruh progresnya.', false)

const { loggedIn } = useUserSession()
</script>

<template>
  <AccountPanel v-if="loggedIn" />
  <section v-else class="mx-auto flex max-w-md flex-col items-start gap-4" aria-labelledby="judul-akun-tamu">
    <h1 id="judul-akun-tamu" class="heading-xl">
      Akun
    </h1>
    <p class="leading-7 text-mute">
      Kamu belum masuk. Masuk untuk melihat XP atau menghapus akunmu.
    </p>
    <NuxtLink to="/masuk" class="control control-primary">
      Masuk atau daftar
    </NuxtLink>
  </section>
</template>
