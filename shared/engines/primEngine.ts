import type { GraphFrame } from '../types/graph'
import { priorityEngine } from './priorityEngine'

export const primEngine = priorityEngine({
  name: 'Prim',
  key: 'key',
  intro: 'Setiap langkah, simpul di luar pohon dengan key terkecil masuk ke pohon.',
  settle: (node, value) => [`Tambahkan ${node}`, `${node} punya key terkecil (${value}) di luar pohon, jadi ${node} masuk pohon.`],
  updateLabel: (_node, next) => `Perbarui ${next}`,
  cost: (_base, weight) => weight,
  show: (_base, weight) => `Bobot ${weight}`,
})

export function treeWeight(frame: GraphFrame): number {
  return Object.values(frame.distances).filter(Number.isFinite).reduce((total, key) => total + key, 0)
}
