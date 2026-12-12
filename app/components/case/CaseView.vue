<script setup lang="ts">
import { computed } from 'vue'
import { NuxtLink } from '#components'
import { itemIds, XP } from '#shared/course/catalog'
import type { Track } from '#shared/types/course'
import type { StudyCase } from '#shared/types/studyCase'
import { useCaseAttempt } from '~/composables/useCaseAttempt'
import { nextStepAfter } from '~/utils/trackSteps'
import PageIntro from '~/components/layout/PageIntro.vue'
import CaseReplay from './CaseReplay.vue'
import CaseVerdictCard from './CaseVerdictCard.vue'
import MapCaseSolver from './MapCaseSolver.vue'
import WordsCaseSolver from './WordsCaseSolver.vue'

const props = defineProps<{ studyCase: StudyCase, track: Track }>()

const { verdict, note, pending, attempted, check, clear } = useCaseAttempt(props.studyCase)
const next = computed(() => nextStepAfter(props.track, itemIds.case(props.studyCase)))
</script>

<template>
  <div class="flex flex-col gap-8">
    <PageIntro :track :meta="`Studi kasus · ${studyCase.setting} · ${XP.case} XP`" :title="studyCase.title" :summary="studyCase.story[0] ?? ''" />
    <div class="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
      <section class="panel flex flex-col gap-4 lg:col-start-2 lg:row-start-1" aria-labelledby="judul-tugas-kasus">
        <p v-for="paragraph in studyCase.story.slice(1)" :key="paragraph" class="leading-7 text-ink">
          {{ paragraph }}
        </p>
        <div class="flex flex-col gap-1 rounded-md border border-pink/40 bg-pink/5 p-4">
          <h2 id="judul-tugas-kasus" class="subhead">
            Tugasmu
          </h2>
          <p class="text-sm leading-6 text-ink">
            {{ studyCase.task }}
          </p>
        </div>
      </section>
      <section class="panel lg:col-start-1 lg:row-span-2 lg:row-start-1" aria-label="Kerjakan studi kasus">
        <WordsCaseSolver v-if="studyCase.kind === 'words'" :study-case :busy="pending" @check="check" @edit="clear" />
        <MapCaseSolver v-else :study-case :busy="pending" @check="check" @edit="clear" />
      </section>
      <div role="status" aria-live="polite" class="lg:col-start-2">
        <CaseVerdictCard v-if="verdict" :verdict :insight="studyCase.insight" :note>
          <NuxtLink v-if="verdict.solved && next" :to="next.to" class="control control-primary self-start">
            Lanjut: {{ next.title }}
          </NuxtLink>
        </CaseVerdictCard>
      </div>
    </div>
    <CaseReplay v-if="attempted" :study-case />
  </div>
</template>
