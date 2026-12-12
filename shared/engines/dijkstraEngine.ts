import { priorityEngine } from './priorityEngine'

export const dijkstraEngine = priorityEngine({
  name: 'Dijkstra',
  key: 'dist',
  intro: 'Antrean prioritas selalu mengambil jarak sementara terkecil.',
  settle: (node, value) => [`Tetapkan ${node}`, `${node} punya jarak sementara terkecil (${value}), jadi jarak ini sudah final.`],
  updateLabel: (node, next) => `Relaksasi ${node}→${next}`,
  cost: (base, weight) => base + weight,
  show: (base, weight) => `${base} + ${weight} = ${base + weight}`,
})
