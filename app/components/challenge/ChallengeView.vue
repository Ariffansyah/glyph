<script setup lang="ts">
import { computed, ref } from 'vue'
import { XP } from '#shared/course/catalog'
import type { Challenge, Track } from '#shared/types/course'
import { useChallengeRun } from '~/composables/useChallengeRun'
import CelebrateMascot from '~/components/ui/CelebrateMascot.vue'
import FormField from '~/components/ui/FormField.vue'
import PageIntro from '~/components/layout/PageIntro.vue'
import TestResults from './TestResults.vue'

const props = defineProps<{ challenge: Challenge, track: Track }>()

const code = ref(props.challenge.starter)
const { running, results, summary, run } = useChallengeRun(props.challenge)
const won = computed(() => results.value.length > 0 && results.value.every(result => result.passed))
</script>

<template>
  <div class="flex flex-col gap-6">
    <PageIntro :track :meta="`Tantangan kode · ${XP.challenge} XP`" :title="challenge.title" :summary="challenge.brief[0] ?? ''" />
    <div class="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <section class="panel flex flex-col gap-4" aria-labelledby="judul-soal">
        <h2 id="judul-soal" class="panel-title">
          Soal
        </h2>
        <p v-for="paragraph in challenge.brief.slice(1)" :key="paragraph" class="leading-7 text-ink">
          {{ paragraph }}
        </p>
        <h3 class="subhead">
          Contoh
        </h3>
        <pre class="code-block"><code>{{ challenge.example }}</code></pre>
        <p class="text-sm leading-6 text-mute">
          Kodemu dijalankan di browser dalam Web Worker dengan batas 2 detik. Server tidak pernah menjalankan kodemu, hanya memeriksa hasilnya.
        </p>
      </section>
      <section class="panel flex flex-col gap-4" aria-labelledby="judul-kode">
        <h2 id="judul-kode" class="panel-title">
          Kode
        </h2>
        <FormField v-slot="{ fieldId }" label="JavaScript">
          <textarea :id="fieldId" v-model="code" rows="14" spellcheck="false" autocapitalize="off" class="field resize-y leading-6" />
        </FormField>
        <div class="flex flex-wrap gap-2">
          <button type="button" class="control control-primary" :disabled="running" @click="run(code)">
            {{ running ? 'Menjalankan…' : 'Jalankan tes' }}
          </button>
          <button type="button" class="control" :disabled="running" @click="code = challenge.starter">
            Kembalikan kode awal
          </button>
        </div>
        <div v-if="summary" class="flex items-center gap-4">
          <CelebrateMascot :key="summary" :won />
          <p role="status" class="text-sm font-semibold text-ink">
            {{ summary }}
          </p>
        </div>
        <TestResults :results />
      </section>
    </div>
  </div>
</template>
