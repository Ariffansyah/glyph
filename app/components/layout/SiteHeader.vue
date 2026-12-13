<script setup lang="ts">
import { NuxtLink } from '#components'
import { navigateTo, useRoute, useUserSession } from '#imports'
import { useProgress } from '~/composables/useProgress'
import GlyphLogo from '~/components/ui/GlyphLogo.vue'

const LINKS = [
  { to: '/belajar', label: 'Belajar', sections: ['/belajar', '/lab', '/latihan', '/tantangan'] },
  { to: '/kasus', label: 'Kasus', sections: ['/kasus'] },
  { to: '/battle', label: 'Battle', sections: ['/battle', '/duel'] },
  { to: '/simulator', label: 'Simulator', sections: [] },
  { to: '/peringkat', label: 'Peringkat', sections: [] },
] as const

const route = useRoute()
const { user, clear } = useUserSession()
const { progress, loggedIn } = useProgress()

function isActive(link: (typeof LINKS)[number]): boolean {
  return route.path === link.to || link.sections.some(section => route.path.startsWith(section))
}

async function signOut(): Promise<void> {
  await clear()
  await navigateTo('/')
}
</script>

<template>
  <header class="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line pb-4">
    <NuxtLink to="/" class="flex min-h-11 items-center gap-2.5">
      <GlyphLogo class="size-9" />
      <span class="font-pixel text-xl text-ink">Glyph</span>
    </NuxtLink>
    <nav aria-label="Navigasi utama" class="order-last w-full sm:order-none sm:w-auto">
      <ul class="flex sm:gap-1">
        <li v-for="link in LINKS" :key="link.to">
          <NuxtLink :to="link.to" class="nav-link" :class="{ 'is-active': isActive(link) }">
            {{ link.label }}
          </NuxtLink>
        </li>
      </ul>
    </nav>
    <div class="ml-auto flex items-center gap-3">
      <template v-if="loggedIn">
        <NuxtLink to="/akun" class="flex min-h-11 items-center gap-2 text-sm text-mute transition-colors hover:text-ink">
          <span class="text-ink">{{ user?.username }}</span>
          <span class="font-mono text-blush">{{ progress.xp }} XP</span>
        </NuxtLink>
        <button type="button" class="control" @click="signOut">
          Keluar
        </button>
      </template>
      <NuxtLink v-else to="/masuk" class="control">
        Masuk
      </NuxtLink>
    </div>
  </header>
</template>
