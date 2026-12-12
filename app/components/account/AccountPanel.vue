<script setup lang="ts">
import { ref } from 'vue'
import { navigateTo, useUserSession } from '#imports'
import { useAction } from '~/composables/useAction'
import { useProgress } from '~/composables/useProgress'
import GlyphMascot from '~/components/ui/GlyphMascot.vue'

const { user, clear } = useUserSession()
const { progress } = useProgress()
const { pending, failed, message, run } = useAction()
const confirming = ref(false)

async function signOut(): Promise<void> {
  await clear()
  await navigateTo('/')
}

function deleteAccount(): Promise<void> {
  return run(async () => {
    await $fetch('/api/account', { method: 'DELETE' })
    await clear()
    await navigateTo('/')
    return ''
  })
}
</script>

<template>
  <section class="mx-auto flex w-full max-w-xl flex-col gap-8" aria-labelledby="judul-akun">
    <div class="flex items-center gap-4">
      <GlyphMascot mood="happy" />
      <div class="flex flex-col gap-1">
        <h1 id="judul-akun" class="heading-xl">
          {{ user?.username }}
        </h1>
        <p class="font-pixel text-blush">
          {{ progress.xp }} XP
        </p>
      </div>
    </div>
    <div class="flex flex-col gap-3 border-t border-line pt-6">
      <h2 class="panel-title">
        Sesi
      </h2>
      <p class="text-sm leading-6 text-mute">
        Keluar dari perangkat ini. Progresmu tetap tersimpan.
      </p>
      <button type="button" class="control self-start" @click="signOut">
        Keluar
      </button>
    </div>
    <div class="flex flex-col gap-3 rounded-lg border border-bad/50 p-5">
      <h2 class="panel-title">
        Hapus akun
      </h2>
      <p class="text-sm leading-6 text-mute">
        Menghapus nama pengguna, kata sandi, semua XP, dan progresmu dari Glyph. Langkah ini tidak bisa dibatalkan.
      </p>
      <button v-if="!confirming" type="button" class="control self-start border-bad text-bad hover:border-bad hover:text-ink" @click="confirming = true">
        Hapus akun
      </button>
      <div v-else class="flex flex-wrap gap-2">
        <button type="button" class="control border-bad bg-bad text-canvas hover:border-bad hover:bg-bad hover:text-canvas" :disabled="pending" @click="deleteAccount">
          Ya, hapus permanen
        </button>
        <button type="button" class="control" :disabled="pending" @click="confirming = false">
          Batal
        </button>
      </div>
      <p v-if="failed" role="alert" class="text-sm text-bad">
        {{ message }}
      </p>
    </div>
  </section>
</template>
