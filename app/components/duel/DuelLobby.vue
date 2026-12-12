<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { NuxtLink } from '#components'
import { battles } from '#shared/battles/catalog'
import type { DuelLobby } from '#shared/types/duel'
import { navigateTo, useUserSession } from '#imports'
import { useAction } from '~/composables/useAction'
import FormField from '~/components/ui/FormField.vue'

const LOBBY_MS = 5_000
const RANDOM = ''

const { loggedIn } = useUserSession()
const { pending, failed, message, run } = useAction()
const waiting = ref(0)
const choice = ref(RANDOM)
const code = ref('')

async function enter(request: Promise<{ code: string }>): Promise<string> {
  const room = await request
  await navigateTo(`/duel/${room.code}`)
  return ''
}

const quickMatch = () => run(() => enter($fetch('/api/duels/match', { method: 'POST' })))
const openPrivate = () => run(() => enter($fetch('/api/duels', { method: 'POST', body: choice.value === RANDOM ? {} : { battleId: choice.value } })))
const joinByCode = () => run(() => enter($fetch(`/api/duels/${code.value.trim().toUpperCase()}/join`, { method: 'POST' })))

async function refreshLobby(): Promise<void> {
  waiting.value = (await $fetch<DuelLobby>('/api/duels').catch(() => ({ waiting: 0 }))).waiting
}

let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  void refreshLobby()
  timer = setInterval(refreshLobby, LOBBY_MS)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <section class="flex flex-col gap-5 rounded-lg border border-pink/40 bg-pink/5 p-5 sm:p-6" aria-labelledby="judul-duel">
    <div class="flex flex-col gap-2">
      <h2 id="judul-duel" class="heading-lg">
        Duel langsung
      </h2>
      <p class="max-w-3xl leading-7 text-ink">
        Lawan pemain lain secara real-time. Kalian mendapat target yang sama, dipilih acak dan baru terlihat saat hitung mundur. Waktunya 3 sampai 7 menit sesuai tingkat kesulitan. Skor tertinggi saat waktu habis menang, dan skor 1000 langsung mengakhiri duel.
      </p>
      <p class="flex items-center gap-2 text-sm text-blush" aria-live="polite">
        <span class="size-2 rounded-full" :class="waiting > 0 ? 'bg-ok' : 'bg-line-strong'" aria-hidden="true" />
        {{ waiting > 0 ? `${waiting} pemain sedang menunggu lawan` : 'Belum ada yang menunggu. Cari lawan dan jadilah yang pertama.' }}
      </p>
    </div>
    <div v-if="loggedIn" class="grid gap-5 md:grid-cols-3">
      <div class="flex flex-col gap-2">
        <p class="subhead">
          Lawan acak
        </p>
        <p class="text-sm leading-6 text-mute">
          Langsung dipasangkan dengan pemain yang sedang menunggu, atau menunggu di room terbuka.
        </p>
        <button type="button" class="control control-primary mt-auto" :disabled="pending" @click="quickMatch">
          Cari lawan
        </button>
      </div>
      <form class="flex flex-col gap-2" @submit.prevent="openPrivate">
        <FormField v-slot="{ fieldId }" label="Room privat">
          <select :id="fieldId" v-model="choice" class="field min-h-11">
            <option :value="RANDOM">
              Battle acak
            </option>
            <option v-for="battle in battles" :key="battle.id" :value="battle.id">
              {{ battle.title }} ({{ battle.difficulty }})
            </option>
          </select>
        </FormField>
        <button type="submit" class="control" :disabled="pending">
          Buat room dan dapatkan kode
        </button>
      </form>
      <form class="flex flex-col gap-2" @submit.prevent="joinByCode">
        <FormField v-slot="{ fieldId }" label="Punya kode?">
          <input :id="fieldId" v-model="code" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCDE" class="field min-h-11 uppercase tracking-[0.3em]">
        </FormField>
        <button type="submit" class="control" :disabled="pending || code.trim().length !== 5">
          Gabung
        </button>
      </form>
    </div>
    <p v-else class="text-sm leading-6 text-ink">
      <NuxtLink to="/masuk?ke=/battle" class="link">
        Masuk
      </NuxtLink>
      untuk berduel. Latihan di bawah tetap bisa dimainkan tanpa akun.
    </p>
    <p v-if="failed && message" role="alert" class="text-sm text-bad">
      {{ message }}
    </p>
  </section>
</template>
