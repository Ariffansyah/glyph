<script setup lang="ts">
import { NuxtPage } from '#components'
import SiteHeader from '~/components/layout/SiteHeader.vue'
</script>

<template>
  <div class="mx-auto flex min-h-dvh max-w-[96rem] flex-col gap-6 px-4 py-5 sm:px-6">
    <SiteHeader />
    <main class="flex-1">
      <NuxtPage />
    </main>
  </div>
</template>
