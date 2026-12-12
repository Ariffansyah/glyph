import type { Preset } from '../types/preset'

const cityMap: Preset = {
  id: 'peta-kota',
  name: 'Peta kota',
  source: ['A B 4', 'A C 2', 'B C 1', 'B D 5', 'C D 8', 'C E 10', 'D E 2', 'D F 6', 'E F 3'].join('\n'),
}

const costlyShortcut: Preset = {
  id: 'jalan-pintas',
  name: 'Jalan pintas mahal',
  source: ['S T 9', 'S A 2', 'A B 2', 'B T 2', 'S C 4', 'C T 4'].join('\n'),
}

const twoIslands: Preset = {
  id: 'dua-pulau',
  name: 'Dua pulau',
  source: ['A B 2', 'B C 3', 'C A 4', 'D E 1'].join('\n'),
}

export const mazePreset: Preset = {
  id: 'labirin',
  name: 'Labirin',
  source: ['A B', 'A F', 'B C', 'B E', 'C D', 'E G', 'F G'].join('\n'),
}

const villageCable: Preset = {
  id: 'kabel-desa',
  name: 'Kabel desa',
  source: ['A B 4', 'A C 3', 'B C 2', 'B D 5', 'C D 7', 'C E 4', 'D E 1', 'D F 3', 'E F 6'].join('\n'),
}

export const defaultGraphPreset = cityMap

export const graphPresets: readonly Preset[] = [cityMap, costlyShortcut, mazePreset, villageCable, twoIslands]
