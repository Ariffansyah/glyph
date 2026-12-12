<script setup lang="ts">
import { graphAlgorithms } from '#shared/engines/graphAlgorithms'
import type { Battle, BattleResult } from '#shared/types/battle'
import { sizeUnit } from '~/utils/battleView'
import FormField from '~/components/ui/FormField.vue'
import BattleMeter from './BattleMeter.vue'
import DfaBattleOutput from './DfaBattleOutput.vue'
import DfaBattleTarget from './DfaBattleTarget.vue'
import GraphBattleOutput from './GraphBattleOutput.vue'
import GraphBattleTarget from './GraphBattleTarget.vue'

const props = defineProps<{ battle: Battle, result: BattleResult, locked?: boolean }>()
const emit = defineEmits<{ submit: [] }>()
const source = defineModel<string>({ required: true })

const unit = sizeUnit(props.battle)
const weighted = props.battle.kind === 'graph' && graphAlgorithms[props.battle.topic].weighted
const hint = props.battle.kind === 'graph'
  ? `Satu sisi per baris: asal tujuan${weighted ? ' bobot' : ''}. Pakai kode titik di peta. Ukuran dihitung dari jumlah sisi.`
  : 'Tulis baris start dan accept, lalu satu transisi per baris: asal simbol tujuan. Transisi yang tidak ditulis menolak string. Ukuran dihitung dari jumlah transisi.'
const placeholder = props.battle.kind === 'graph'
  ? `${props.battle.start} ${props.battle.order[1] ?? ''}${weighted ? ' 3' : ''}`
  : `start s0\naccept s1\ns0 ${props.battle.alphabet[0] ?? 'a'} s1`
</script>

<template>
  <div class="grid items-start gap-6 lg:grid-cols-[22rem_minmax(0,1fr)_minmax(0,1fr)]">
    <section class="panel flex flex-col gap-4 lg:col-start-3 lg:row-start-1" aria-labelledby="judul-target">
      <div class="flex flex-col gap-1">
        <h2 id="judul-target" class="panel-title">
          Target
        </h2>
        <p class="text-sm leading-6 text-ink">
          {{ battle.goal }}
        </p>
      </div>
      <GraphBattleTarget v-if="battle.kind === 'graph'" :battle />
      <DfaBattleTarget v-else :battle />
    </section>

    <section class="panel flex flex-col gap-4 lg:col-start-1 lg:row-span-2 lg:row-start-1" aria-labelledby="judul-rancangan">
      <h2 id="judul-rancangan" class="panel-title">
        Rancanganmu
      </h2>
      <p v-for="paragraph in battle.brief.slice(1)" :key="paragraph" class="text-sm leading-6 text-ink">
        {{ paragraph }}
      </p>
      <FormField v-slot="{ fieldId }" :label="battle.kind === 'graph' ? 'Daftar sisi' : 'Definisi DFA'">
        <textarea
          :id="fieldId"
          v-model="source"
          rows="9"
          spellcheck="false"
          autocapitalize="off"
          autocomplete="off"
          class="field resize-y leading-6"
          :placeholder
          :readonly="locked"
          :aria-describedby="`${fieldId}-petunjuk`"
          @keydown.ctrl.enter.prevent="emit('submit')"
          @keydown.meta.enter.prevent="emit('submit')"
        />
        <p :id="`${fieldId}-petunjuk`" class="text-xs leading-5 text-mute">
          {{ hint }}
        </p>
      </FormField>
      <ul v-if="result.errors.length > 0" role="alert" class="flex flex-col gap-1 rounded-md border border-bad/60 bg-bad/10 p-3 text-sm leading-6 text-ink">
        <li v-for="error in result.errors" :key="error">
          {{ error }}
        </li>
      </ul>
      <BattleMeter :result :par="battle.par" :size-unit="unit" />
      <slot name="actions" />
    </section>

    <section class="panel flex flex-col gap-4 lg:col-start-2 lg:row-start-1" aria-labelledby="judul-hasil">
      <h2 id="judul-hasil" class="panel-title">
        Hasilmu
      </h2>
      <GraphBattleOutput v-if="battle.kind === 'graph' && result.kind === 'graph'" :battle :result />
      <DfaBattleOutput v-else-if="battle.kind === 'dfa' && result.kind === 'dfa'" :battle :result />
    </section>

    <div v-if="$slots.default" class="lg:col-span-2 lg:col-start-2 lg:row-start-2">
      <slot />
    </div>
  </div>
</template>
