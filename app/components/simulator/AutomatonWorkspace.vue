<script setup lang="ts">
import { computed, ref } from 'vue'
import { tracksByTopic } from '#shared/course/catalog'
import { dfaEngine } from '#shared/engines/dfaEngine'
import { automatonPresets, defaultAutomatonPreset } from '#shared/presets/automatonPresets'
import type { AutomatonPreset } from '#shared/types/preset'
import { checkWord, parseDfa } from '#shared/validators/automatonValidator'
import AutomatonCanvas from '~/components/visual/AutomatonCanvas.vue'
import FormField from '~/components/ui/FormField.vue'
import InputPanel from './InputPanel.vue'
import InputTape from '~/components/visual/InputTape.vue'
import SimulationShell from './SimulationShell.vue'
import StateInspector from './StateInspector.vue'
import TransitionTable from '~/components/visual/TransitionTable.vue'

const props = withDefaults(defineProps<{ preset?: AutomatonPreset, embedded?: boolean }>(), {
  preset: () => defaultAutomatonPreset,
  embedded: false,
})

const HINT = 'Tulis baris start dan accept, lalu satu transisi per baris: asal simbol tujuan. Transisi yang tidak ditulis membuat string ditolak.'

const source = ref(props.preset.source)
const word = ref(props.preset.word)

const parsed = computed(() => parseDfa(source.value))
const dfa = computed(() => (parsed.value.ok ? parsed.value.value : null))
const errors = computed(() => (parsed.value.ok ? checkWord(parsed.value.value, word.value) : parsed.value.errors))
const steps = computed(() => (dfa.value && errors.value.length === 0 ? dfaEngine(dfa.value, word.value) : []))

function loadPreset(preset: AutomatonPreset): void {
  source.value = preset.source
  word.value = preset.word
}
</script>

<template>
  <SimulationShell :steps :title="tracksByTopic.dfa.title">
    <template v-if="!embedded" #input>
      <InputPanel
        v-model="source"
        title="Automaton"
        source-label="Definisi DFA"
        :hint="HINT"
        :presets="automatonPresets"
        :errors
        @preset="loadPreset"
      >
        <FormField v-slot="{ fieldId }" label="String input">
          <input
            :id="fieldId"
            v-model="word"
            type="text"
            class="field min-h-11"
            spellcheck="false"
            autocomplete="off"
            autocapitalize="off"
            placeholder="Kosongkan untuk ε"
          >
        </FormField>
      </InputPanel>
    </template>
    <template #stage="{ step }">
      <div v-if="dfa" class="flex flex-col gap-5">
        <AutomatonCanvas :dfa :frame="step.frame" />
        <InputTape :word :head="step.frame.head" :status="step.frame.status" />
      </div>
    </template>
    <template #inspector="{ step }">
      <StateInspector :step>
        <TransitionTable v-if="dfa" :dfa :frame="step.frame" />
      </StateInspector>
    </template>
  </SimulationShell>
</template>
