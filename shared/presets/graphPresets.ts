import type { Preset } from '../types/preset'

// Line order places the nodes around the circle, chosen so that no two edges cross.
const cityMap: Preset = {
  id: 'peta-kota',
  name: 'Peta kota',
  source: ['A B 4', 'B D 5', 'D F 6', 'E F 3', 'C E 10', 'A C 2', 'B C 1', 'C D 8', 'D E 2'].join('\n'),
}

const costlyShortcut: Preset = {
  id: 'jalan-pintas',
  name: 'Jalan pintas mahal',
  source: ['S A 2', 'A B 2', 'B T 2', 'C T 4', 'S C 4', 'S T 9'].join('\n'),
}

const twoIslands: Preset = {
  id: 'dua-pulau',
  name: 'Dua pulau',
  source: ['A B 2', 'B C 3', 'C A 4', 'D E 1'].join('\n'),
}

const mazePreset: Preset = {
  id: 'labirin',
  name: 'Labirin',
  source: ['A B', 'B C', 'C D', 'B E', 'E G', 'F G', 'A F'].join('\n'),
}

const villageCable: Preset = {
  id: 'kabel-desa',
  name: 'Kabel desa',
  source: ['A B 4', 'B D 5', 'D F 3', 'E F 6', 'C E 4', 'A C 3', 'B C 2', 'C D 7', 'D E 1'].join('\n'),
}

export const defaultGraphPreset = cityMap

export const graphPresets: readonly Preset[] = [cityMap, costlyShortcut, mazePreset, villageCable, twoIslands]
