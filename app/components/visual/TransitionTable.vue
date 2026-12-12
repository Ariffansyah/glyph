<script setup lang="ts">
import { computed } from 'vue'
import type { AutomatonFrame, Dfa } from '#shared/types/automaton'
import SectionBlock from '~/components/ui/SectionBlock.vue'

const props = defineProps<{ dfa: Dfa, frame: AutomatonFrame }>()

const rows = computed(() => props.dfa.states.map(state => ({
  state,
  marker: `${state === props.dfa.start ? '→' : ''}${props.dfa.accepting.includes(state) ? '*' : ''}`,
  tone: state === props.frame.state ? 'text-pink' : 'text-ink',
  cells: props.dfa.alphabet.map(symbol => ({
    symbol,
    target: targetOf(state, symbol),
    tone: isTaken(state, symbol) ? 'bg-pink text-canvas' : '',
  })),
})))

function targetOf(state: string, symbol: string): string {
  return props.dfa.transitions.find(move => move.from === state && move.symbol === symbol)?.to ?? '-'
}

function isTaken(state: string, symbol: string): boolean {
  const move = props.frame.transition
  return move?.from === state && move.symbol === symbol
}
</script>

<template>
  <SectionBlock title="Tabel transisi δ" caption="→ awal, * penerima, - tidak ada">
    <table class="data-table">
      <thead>
        <tr>
          <th scope="col">
            State
          </th>
          <th v-for="symbol in dfa.alphabet" :key="symbol" scope="col">
            {{ symbol }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.state" :class="row.tone">
          <th scope="row">
            {{ row.marker }}{{ row.state }}
          </th>
          <td v-for="cell in row.cells" :key="cell.symbol" class="transition-colors duration-300" :class="cell.tone">
            {{ cell.target }}
          </td>
        </tr>
      </tbody>
    </table>
  </SectionBlock>
</template>
