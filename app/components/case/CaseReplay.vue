<script setup lang="ts">
import { computed, ref } from 'vue'
import { tracksByTopic } from '#shared/course/catalog'
import type { StudyCase } from '#shared/types/studyCase'
import AutomatonWorkspace from '~/components/simulator/AutomatonWorkspace.vue'
import GraphWorkspace from '~/components/simulator/GraphWorkspace.vue'

const props = defineProps<{ studyCase: StudyCase }>()

const open = ref(false)
const word = ref(props.studyCase.kind === 'words' ? props.studyCase.words[0] ?? '' : '')
const preset = computed(() => ({ id: props.studyCase.id, name: props.studyCase.title, source: props.studyCase.source, word: word.value }))
const { label } = tracksByTopic[props.studyCase.topic]
</script>

<template>
  <section class="flex flex-col gap-5 border-t border-line pt-8" aria-labelledby="judul-cara">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div class="flex max-w-2xl flex-col gap-2">
        <h2 id="judul-cara" class="heading-lg">
          Cara {{ label }} menyelesaikannya
        </h2>
        <p class="leading-7 text-mute">
          {{ studyCase.kind === 'words'
            ? 'Pilih urutan koin, lalu putar DFA-nya simbol demi simbol.'
            : `Putar mesin ${label} pada peta yang sama, langkah demi langkah. Kode titik di simulasi sama dengan kode di peta.` }}
        </p>
      </div>
      <button v-if="!open" type="button" class="control" @click="open = true">
        Tampilkan simulasi
      </button>
    </div>
    <template v-if="open">
      <div v-if="studyCase.kind === 'words'" class="flex flex-wrap gap-2" role="group" aria-label="Urutan koin yang disimulasikan">
        <button
          v-for="option in studyCase.words"
          :key="option"
          type="button"
          class="control font-mono"
          :class="{ 'control-primary': option === word }"
          :aria-pressed="option === word"
          @click="word = option"
        >
          {{ option }}
        </button>
      </div>
      <AutomatonWorkspace v-if="studyCase.kind === 'words'" :key="word" :preset embedded />
      <GraphWorkspace v-else :algorithm="studyCase.topic" :preset embedded />
    </template>
  </section>
</template>
