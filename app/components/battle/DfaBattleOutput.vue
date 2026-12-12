<script setup lang="ts">
import { computed } from 'vue'
import { battleWords } from '#shared/battles/evaluate'
import type { AutomatonFrame } from '#shared/types/automaton'
import type { DfaBattle, DfaBattleResult } from '#shared/types/battle'
import { battleSample } from '~/utils/battleView'
import AutomatonCanvas from '~/components/visual/AutomatonCanvas.vue'
import WordGrid from './WordGrid.vue'

const MISS_LIMIT = 3

const props = defineProps<{ battle: DfaBattle, result: DfaBattleResult }>()

const words = battleWords(props.battle)
const truth = words.map(word => props.battle.accepts(word))
const sample = battleSample(props.battle)

const frame = computed<AutomatonFrame | null>(() => props.result.dfa && { state: props.result.dfa.start, head: 0, transition: null, status: 'reading' })
const misses = computed(() => words
  .flatMap((word, index) => (props.result.verdicts[index] === truth[index] ? [] : [{ word: word === '' ? 'ε' : word, accept: truth[index] }]))
  .slice(0, MISS_LIMIT))
</script>

<template>
  <div v-if="result.dfa && frame" class="flex flex-col gap-4">
    <AutomatonCanvas :dfa="result.dfa" :frame />
    <WordGrid :words="sample" :verdicts="result.verdicts" :expected="truth" />
    <div v-if="misses.length > 0" class="flex flex-col gap-1.5">
      <p class="text-xs font-semibold text-mute">
        Contoh yang masih beda
      </p>
      <ul class="flex flex-col gap-1 text-sm text-ink">
        <li v-for="miss in misses" :key="miss.word">
          <span class="font-mono text-bad">{{ miss.word }}</span> seharusnya {{ miss.accept ? 'diterima' : 'ditolak' }}
        </li>
      </ul>
    </div>
    <p v-else class="text-sm font-semibold text-ok">
      Semua {{ words.length }} string cocok dengan target.
    </p>
  </div>
  <p v-else class="rounded-md border border-dashed border-line-strong p-6 text-sm leading-6 text-mute">
    {{ result.errors.length > 0 ? 'Perbaiki baris yang salah di editor, lalu DFA-mu muncul di sini.' : 'Tulis baris start, accept, dan transisi pertamamu. DFA-mu langsung diuji di sini.' }}
  </p>
</template>
