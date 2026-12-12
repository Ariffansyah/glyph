<script setup lang="ts">
import { computed } from 'vue'
import type { CaseResult } from '~/composables/useChallengeRun'

const props = defineProps<{ results: readonly CaseResult[] }>()

const rows = computed(() => props.results.map(result => ({
  ...result,
  fields: [
    { label: 'Masukan', value: result.input },
    { label: 'Diharapkan', value: result.expected },
    { label: 'Hasilmu', value: result.actual },
  ],
})))
</script>

<template>
  <ol v-if="rows.length > 0" class="flex flex-col gap-2">
    <li v-for="row in rows" :key="row.number" class="flex flex-col gap-2 rounded-md border p-3" :class="row.passed ? 'border-ok/50' : 'border-bad/50'">
      <p class="text-sm font-semibold" :class="row.passed ? 'text-ok' : 'text-bad'">
        Tes {{ row.number }}: {{ row.passed ? 'lolos' : 'gagal' }}
      </p>
      <dl class="grid gap-1.5 font-mono text-xs">
        <div v-for="field in row.fields" :key="field.label" class="grid gap-x-3 sm:grid-cols-[6rem_minmax(0,1fr)]">
          <dt class="text-mute">
            {{ field.label }}
          </dt>
          <dd class="break-all text-ink">
            {{ field.value }}
          </dd>
        </div>
      </dl>
    </li>
  </ol>
  <p v-else class="text-sm leading-6 text-mute">
    Belum ada hasil. Tekan Jalankan tes untuk menguji kodemu pada empat kasus acak.
  </p>
</template>
