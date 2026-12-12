<script setup lang="ts">
import { computed } from 'vue'
import { graphAlgorithms } from '#shared/engines/graphAlgorithms'
import type { TraceModel } from '#shared/trace/buildTrace'
import { graphViews } from '~/utils/graphViews'
import AutomatonCanvas from '~/components/visual/AutomatonCanvas.vue'
import GraphCanvas from '~/components/visual/GraphCanvas.vue'
import GraphDetails from '~/components/visual/GraphDetails.vue'
import InputTape from '~/components/visual/InputTape.vue'
import TransitionTable from '~/components/visual/TransitionTable.vue'

const props = defineProps<{ model: TraceModel, position: number, selectAction?: string }>()
const emit = defineEmits<{ select: [name: string] }>()

const graphStep = computed(() => (props.model.kind === 'graph' ? props.model.steps[props.position] : undefined))
const automatonStep = computed(() => (props.model.kind === 'automaton' ? props.model.steps[props.position] : undefined))
</script>

<template>
  <div v-if="model.kind === 'graph' && graphStep" class="flex flex-col gap-5">
    <GraphCanvas
      :graph="model.graph"
      :frame="graphStep.frame"
      :weighted="graphAlgorithms[model.algorithm].weighted"
      :select-action
      @select="emit('select', $event)"
    />
    <div class="grid gap-5 md:grid-cols-2">
      <GraphDetails :algorithm="model.algorithm" :nodes="model.graph.nodes" :frame="graphStep.frame" :with-frontier="graphViews[model.algorithm].labFrontier" />
    </div>
  </div>
  <div v-else-if="model.kind === 'automaton' && automatonStep" class="flex flex-col gap-5">
    <AutomatonCanvas :dfa="model.dfa" :frame="automatonStep.frame" :select-action @select="emit('select', $event)" />
    <InputTape :word="model.word" :head="automatonStep.frame.head" :status="automatonStep.frame.status" />
    <TransitionTable :dfa="model.dfa" :frame="automatonStep.frame" />
  </div>
</template>
