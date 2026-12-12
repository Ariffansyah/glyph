<script setup lang="ts">
import { computed, ref } from 'vue'
import { tracksByTopic } from '#shared/course/catalog'
import { graphAlgorithms } from '#shared/engines/graphAlgorithms'
import { defaultGraphPreset, graphPresets } from '#shared/presets/graphPresets'
import type { GraphAlgorithm } from '#shared/types/graph'
import type { Preset } from '#shared/types/preset'
import { parseGraph } from '#shared/validators/graphValidator'
import FormField from '~/components/ui/FormField.vue'
import GraphCanvas from '~/components/visual/GraphCanvas.vue'
import GraphDetails from '~/components/visual/GraphDetails.vue'
import InputPanel from './InputPanel.vue'
import SimulationShell from './SimulationShell.vue'
import StateInspector from './StateInspector.vue'

const props = withDefaults(defineProps<{ algorithm: GraphAlgorithm, preset?: Preset, embedded?: boolean }>(), {
  preset: () => defaultGraphPreset,
  embedded: false,
})

const HINT = 'Satu sisi per baris: asal tujuan bobot. Bobot boleh dikosongkan (bernilai 1). Graf tidak berarah, maksimal 10 simpul.'

const source = ref(props.preset.source)
const chosenStart = ref('')

const parsed = computed(() => parseGraph(source.value))
const graph = computed(() => (parsed.value.ok ? parsed.value.value : null))
const nodes = computed(() => graph.value?.nodes ?? [])
const start = computed({
  get: () => (nodes.value.includes(chosenStart.value) ? chosenStart.value : (nodes.value[0] ?? '')),
  set: (node: string) => {
    chosenStart.value = node
  },
})
const steps = computed(() => (graph.value ? graphAlgorithms[props.algorithm].engine(graph.value, start.value) : []))

function loadPreset(preset: Preset): void {
  source.value = preset.source
  chosenStart.value = ''
}
</script>

<template>
  <SimulationShell :steps :title="tracksByTopic[algorithm].title">
    <template v-if="!embedded" #input>
      <InputPanel
        v-model="source"
        title="Graf"
        source-label="Daftar sisi"
        :hint="HINT"
        :presets="graphPresets"
        :errors="parsed.ok ? [] : parsed.errors"
        @preset="loadPreset"
      >
        <FormField v-slot="{ fieldId }" label="Simpul awal">
          <select :id="fieldId" v-model="start" class="field min-h-11" :disabled="nodes.length === 0">
            <option v-for="node in nodes" :key="node" :value="node">
              {{ node }}
            </option>
          </select>
        </FormField>
      </InputPanel>
    </template>
    <template #stage="{ step }">
      <GraphCanvas
        v-if="graph"
        :graph
        :frame="step.frame"
        :weighted="graphAlgorithms[algorithm].weighted"
        select-action="Mulai dari simpul"
        @select="start = $event"
      />
    </template>
    <template #inspector="{ step }">
      <StateInspector :step>
        <GraphDetails :algorithm :nodes :frame="step.frame" />
      </StateInspector>
    </template>
  </SimulationShell>
</template>
