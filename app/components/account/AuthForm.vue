<script setup lang="ts">
import { computed, ref } from 'vue'
import { checkCredentials } from '#shared/validators/accountValidator'
import { navigateTo, useRoute, useUserSession } from '#imports'
import { useAction } from '~/composables/useAction'
import FormField from '~/components/ui/FormField.vue'
import GlyphMascot from '~/components/ui/GlyphMascot.vue'

type Mode = 'login' | 'register'
type Field = 'username' | 'password'

const MODES = {
  login: { title: 'Masuk', action: 'Masuk', switchTo: 'register', switchText: 'Belum punya akun? Daftar', path: '/api/auth/login', greeting: 'Halo lagi! Senang kamu kembali.' },
  register: { title: 'Daftar', action: 'Buat akun', switchTo: 'login', switchText: 'Sudah punya akun? Masuk', path: '/api/auth/register', greeting: 'Halo! Ayo buat akunmu.' },
} as const

const LINES = {
  username: 'Nama pengguna akan tampil di peringkat.',
  password: 'Tenang, aku tidak mengintip.',
} as const

const mode = ref<Mode>('login')
const username = ref('')
const password = ref('')
const focused = ref<Field | null>(null)
const copy = computed(() => MODES[mode.value])
const { fetch: refreshSession } = useUserSession()
const route = useRoute()
// Only plain same-site paths are followed, so the link cannot bounce a learner to another site.
const SAFE_PATH = /^\/[\w-]+(?:\/[\w-]+)*$/
const destination = computed(() => {
  const next = route.query.ke
  return typeof next === 'string' && SAFE_PATH.test(next) ? next : '/belajar'
})
const { pending, failed, message, run } = useAction()

const mood = computed(() => {
  if (pending.value) return 'happy'
  if (failed.value) return 'think'
  if (focused.value === 'password') return 'shy'
  return focused.value ? 'idle' : 'wave'
})
const line = computed(() => (failed.value ? message.value : (focused.value ? LINES[focused.value] : copy.value.greeting)))

function submit(): Promise<void> {
  return run(async () => {
    const credentials = { username: username.value.trim().toLowerCase(), password: password.value }
    const problems = checkCredentials(credentials)
    if (problems.length > 0) throw new Error(problems.join(' '))
    await $fetch(copy.value.path, { method: 'POST', body: credentials })
    await refreshSession()
    await navigateTo(destination.value)
    return ''
  })
}

function switchMode(): void {
  mode.value = copy.value.switchTo
  failed.value = false
  message.value = ''
}
</script>

<template>
  <section class="mx-auto flex w-full max-w-md flex-col gap-6" aria-labelledby="judul-masuk">
    <div class="flex items-end gap-4">
      <GlyphMascot :mood class="mascot-lg" />
      <p class="chamfer mb-6 flex-1 bg-surface px-4 py-3 text-sm leading-6 text-ink" role="status" aria-live="polite">
        {{ line }}
      </p>
    </div>
    <div class="flex flex-col gap-5 rounded-lg border border-line bg-surface p-6">
      <h1 id="judul-masuk" class="heading-xl">
        {{ copy.title }}
      </h1>
      <form class="flex flex-col gap-4" novalidate @submit.prevent="submit">
        <FormField v-slot="{ fieldId }" label="Nama pengguna">
          <input
            :id="fieldId"
            v-model="username"
            class="field min-h-11"
            autocomplete="username"
            autocapitalize="off"
            spellcheck="false"
            required
            @focus="focused = 'username'"
            @blur="focused = null"
          >
        </FormField>
        <FormField v-slot="{ fieldId }" label="Kata sandi">
          <input
            :id="fieldId"
            v-model="password"
            type="password"
            class="field min-h-11"
            :autocomplete="mode === 'login' ? 'current-password' : 'new-password'"
            required
            @focus="focused = 'password'"
            @blur="focused = null"
          >
        </FormField>
        <p class="text-xs leading-5 text-mute">
          Nama pengguna 3 sampai 20 karakter: huruf kecil, angka, atau garis bawah. Kata sandi minimal 8 karakter.
        </p>
        <p v-if="mode === 'register'" class="text-xs leading-5 text-mute">
          Dengan membuat akun, kamu menyetujui
          <NuxtLink to="/syarat" class="link">
            Syarat Layanan
          </NuxtLink>
          dan
          <NuxtLink to="/privasi" class="link">
            Kebijakan Privasi</NuxtLink>.
        </p>
        <button type="submit" class="control control-primary" :disabled="pending">
          {{ copy.action }}
        </button>
      </form>
      <button type="button" class="link self-start text-sm" @click="switchMode">
        {{ copy.switchText }}
      </button>
    </div>
  </section>
</template>
