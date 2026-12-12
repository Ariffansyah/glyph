import type { GraphAlgorithm } from '#shared/types/graph'

interface GraphView {
  readonly frontier: string
  readonly order: string
  readonly distance: string
  readonly table: string
  readonly labFrontier: boolean
}

export const graphViews: Readonly<Record<GraphAlgorithm, GraphView>> = {
  bfs: { frontier: 'Antrean (FIFO)', order: 'Kiri = depan antrean', distance: 'Jarak (sisi)', table: 'Tabel jarak', labFrontier: true },
  dfs: { frontier: 'Tumpukan (LIFO)', order: 'Kanan = puncak tumpukan', distance: 'Kedalaman', table: 'Tabel kedalaman', labFrontier: true },
  dijkstra: { frontier: 'Antrean prioritas', order: 'Kiri = jarak terkecil', distance: 'Jarak (bobot)', table: 'Tabel jarak', labFrontier: false },
  prim: { frontier: 'Antrean prioritas', order: 'Kiri = key terkecil', distance: 'Key (bobot sisi)', table: 'Tabel key', labFrontier: false },
}
