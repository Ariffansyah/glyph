<script setup lang="ts">
import { NuxtLink } from '#components'
import { CONTACT_EMAIL } from '~/utils/legalDocuments'
import GlyphLogo from '~/components/ui/GlyphLogo.vue'

const LINKS = [
  { to: '/belajar', label: 'Peta belajar' },
  { to: '/kasus', label: 'Studi kasus' },
  { to: '/battle', label: 'Battle' },
  { to: '/simulator', label: 'Simulator' },
  { to: '/peringkat', label: 'Peringkat' },
  { to: '/syarat', label: 'Syarat Layanan' },
  { to: '/privasi', label: 'Kebijakan Privasi' },
] as const
</script>

<template>
  <footer class="mt-8 flex flex-col gap-6 border-t border-line pt-8 pb-4 text-sm text-mute md:flex-row md:items-start md:justify-between">
    <div class="flex flex-col gap-2">
      <p class="flex items-center gap-2">
        <GlyphLogo class="size-6" />
        <span class="font-pixel text-ink">Glyph</span>
      </p>
      <p>Belajar algoritma graf dan automata, langkah demi langkah.</p>
      <p>© 2026 Tim Glyph · <a :href="`mailto:${CONTACT_EMAIL}`" class="link">{{ CONTACT_EMAIL }}</a></p>
    </div>
    <nav aria-label="Tautan kaki halaman">
      <ul class="flex flex-wrap gap-x-5 gap-y-1">
        <li v-for="link in LINKS" :key="link.to">
          <NuxtLink :to="link.to" class="inline-flex min-h-11 items-center transition-colors hover:text-ink">
            {{ link.label }}
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </footer>
</template>
