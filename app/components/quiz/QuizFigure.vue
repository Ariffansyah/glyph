<script setup lang="ts">
import type { QuizFigure } from '#shared/types/quiz'
import AutomatonCanvas from '~/components/visual/AutomatonCanvas.vue'
import GraphCanvas from '~/components/visual/GraphCanvas.vue'

defineProps<{ figure: QuizFigure }>()
</script>

<template>
  <GraphCanvas v-if="figure.kind === 'graph'" :graph="figure.graph" :frame="figure.frame" :weighted="figure.weighted" />
  <AutomatonCanvas v-else :dfa="figure.dfa" :frame="figure.frame" />
</template>
