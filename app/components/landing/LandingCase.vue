<script setup lang="ts">
import { NuxtLink } from '#components'
import { angkotCase, studyCases } from '#shared/cases/catalog'
import { tracksByTopic } from '#shared/course/catalog'
import { useCaseAttempt } from '~/composables/useCaseAttempt'
import CaseVerdictCard from '~/components/case/CaseVerdictCard.vue'
import MapCaseSolver from '~/components/case/MapCaseSolver.vue'
import PixelGlyph from '~/components/ui/PixelGlyph.vue'

const others = studyCases.filter(studyCase => studyCase !== angkotCase)
const { verdict, note, pending, check, clear } = useCaseAttempt(angkotCase)
</script>

<template>
  <section class="grid items-start gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" aria-labelledby="judul-kasus-nyata">
    <div class="flex flex-col gap-4">
      <h2 id="judul-kasus-nyata" class="heading-lg">
        Pakai untuk masalah nyata
      </h2>
      <p v-for="paragraph in angkotCase.story" :key="paragraph" class="leading-7 text-ink">
        {{ paragraph }}
      </p>
      <p class="rounded-md border border-pink/40 bg-pink/5 p-4 text-sm leading-6 text-ink">
        {{ angkotCase.task }}
      </p>
    </div>
    <div class="panel flex flex-col gap-5 lg:col-start-2 lg:row-span-2 lg:row-start-1">
      <MapCaseSolver :study-case="angkotCase" :busy="pending" @check="check" @edit="clear" />
      <div role="status" aria-live="polite">
        <CaseVerdictCard v-if="verdict" :verdict :insight="angkotCase.insight" :note />
      </div>
    </div>
    <nav class="flex flex-col gap-2" aria-labelledby="judul-kasus-lain">
      <h3 id="judul-kasus-lain" class="subhead">
        Studi kasus lainnya
      </h3>
      <ul class="flex flex-col">
        <li v-for="studyCase in others" :key="studyCase.id">
          <NuxtLink :to="`/kasus/${studyCase.id}`" class="path-link group">
            <PixelGlyph name="pin" class="size-4 shrink-0 text-line-strong transition-colors group-hover:text-pink" />
            <span class="flex min-w-0 flex-col">
              <span class="font-semibold text-ink">{{ studyCase.title }}</span>
              <span class="text-xs text-mute">{{ tracksByTopic[studyCase.topic].label }} · {{ studyCase.setting }}</span>
            </span>
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </section>
</template>
