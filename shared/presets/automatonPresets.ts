import type { AutomatonPreset } from '../types/preset'

const endsWithAb: AutomatonPreset = {
  id: 'akhiran-ab',
  name: 'Berakhiran ab',
  word: 'abbab',
  source: ['start q0', 'accept q2', 'q0 a q1', 'q0 b q0', 'q1 a q1', 'q1 b q2', 'q2 a q1', 'q2 b q0'].join('\n'),
}

const divisibleByThree: AutomatonPreset = {
  id: 'kelipatan-tiga',
  name: 'Biner kelipatan 3',
  word: '1001',
  source: ['start r0', 'accept r0', 'r0 0 r0', 'r0 1 r1', 'r1 0 r2', 'r1 1 r0', 'r2 0 r1', 'r2 1 r2'].join('\n'),
}

const startsWithA: AutomatonPreset = {
  id: 'awalan-a',
  name: 'Diawali a (parsial)',
  word: 'ba',
  source: ['start s', 'accept t', 's a t', 't a t', 't b t'].join('\n'),
}

export const defaultAutomatonPreset = endsWithAb

export const automatonPresets: readonly AutomatonPreset[] = [endsWithAb, divisibleByThree, startsWithA]
