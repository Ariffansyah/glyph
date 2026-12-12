<script setup lang="ts">
import type { LegalDocument } from '~/utils/legalDocuments'

defineProps<{ content: LegalDocument }>()
</script>

<template>
  <article class="mx-auto flex max-w-3xl flex-col gap-8">
    <header class="flex flex-col gap-3 border-b border-line pb-6">
      <h1 class="heading-xl">
        {{ content.title }}
      </h1>
      <p class="leading-7 text-mute">
        {{ content.summary }}
      </p>
      <p class="text-sm text-blush">
        Terakhir diperbarui {{ content.updated }}
      </p>
    </header>
    <section v-for="section in content.sections" :key="section.heading" class="flex flex-col gap-3">
      <h2 class="text-xl font-semibold text-ink">
        {{ section.heading }}
      </h2>
      <p v-for="paragraph in section.paragraphs" :key="paragraph" class="leading-7 text-ink">
        {{ paragraph }}
      </p>
    </section>
  </article>
</template>
