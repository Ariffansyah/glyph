import { battleWords } from '#shared/battles/evaluate'
import type { Battle, DfaBattle } from '#shared/types/battle'
import { formatDistance } from '#shared/utils/format'

const SAMPLE_LENGTH = 6
const SAMPLE_SIZE = 31

export const difficultyTones: Readonly<Record<Battle['difficulty'], string>> = {
  Mudah: 'text-ok',
  Sedang: 'text-blush',
  Sulit: 'text-bad',
}

export function sizeUnit(battle: Battle): string {
  return battle.kind === 'graph' ? 'sisi' : 'transisi'
}

export function battleSample(battle: DfaBattle): string[] {
  return battleWords(battle).filter(word => word.length <= SAMPLE_LENGTH).slice(0, SAMPLE_SIZE)
}

export function stepCaptions(places: readonly string[], order: readonly string[], values: Readonly<Record<string, number>>): Record<string, string> {
  return Object.fromEntries(places.map((id) => {
    const position = order.indexOf(id)
    return [id, `${position < 0 ? '–' : `#${position + 1}`} · ${formatDistance(values[id] ?? Infinity)}`]
  }))
}
