<script setup lang="ts">
import { ref } from 'vue'
import { NuxtLink } from '#components'
import type { DuelState } from '#shared/types/duel'
import { useUserSession } from '#imports'
import GlyphMascot from '~/components/ui/GlyphMascot.vue'

const props = defineProps<{ state: DuelState, pending: boolean }>()
const emit = defineEmits<{ cancel: [], join: [] }>()

const { loggedIn } = useUserSession()
const copied = ref<'idle' | 'done' | 'failed'>('idle')
const host = props.state.players[0]?.username ?? ''

async function copyLink(): Promise<void> {
  try {
    await navigator.clipboard.writeText(window.location.href)
    copied.value = 'done'
  }
  catch {
    copied.value = 'failed'
  }
}
</script>

<template>
  <section class="panel flex flex-col items-center gap-5 px-6 py-12 text-center" aria-live="polite">
    <GlyphMascot :mood="state.role === 'host' ? 'think' : 'wave'" class="mascot-lg" />
    <template v-if="state.role === 'host'">
      <h2 class="heading-lg">
        {{ state.isPublic ? 'Mencari lawan…' : 'Menunggu lawan…' }}
      </h2>
      <p v-if="state.isPublic" class="max-w-md leading-7 text-mute">
        Pemain lain yang menekan "Cari lawan" langsung masuk ke sini. Battle-nya dipilih acak dan baru terlihat saat hitung mundur.
      </p>
      <template v-else>
        <p class="max-w-md leading-7 text-mute">
          Bagikan kode atau tautan ini ke lawanmu. Duel dimulai begitu ia bergabung.
        </p>
        <p class="font-pixel text-5xl tracking-[0.3em] text-blush">
          {{ state.code }}
        </p>
        <button type="button" class="control" @click="copyLink">
          {{ copied === 'done' ? 'Tautan tersalin' : 'Salin tautan' }}
        </button>
        <p v-if="copied === 'failed'" class="text-sm text-mute">
          Salin manual: <span class="font-mono text-ink">/duel/{{ state.code }}</span>
        </p>
      </template>
      <button type="button" class="control" :disabled="pending" @click="emit('cancel')">
        Batalkan
      </button>
      <p class="text-xs text-mute">
        Biarkan halaman ini terbuka. Room tertutup sendiri jika kamu pergi.
      </p>
    </template>
    <template v-else>
      <h2 class="heading-lg">
        {{ host }} mengajakmu duel
      </h2>
      <p class="max-w-md leading-7 text-mute">
        Kalian mendapat target yang sama dan waktu yang sama. Skor tertinggi saat waktu habis menang.
      </p>
      <button v-if="loggedIn" type="button" class="control control-primary" :disabled="pending" @click="emit('join')">
        Gabung duel
      </button>
      <NuxtLink v-else :to="`/masuk?ke=/duel/${state.code}`" class="control control-primary">
        Masuk untuk bergabung
      </NuxtLink>
    </template>
  </section>
</template>
