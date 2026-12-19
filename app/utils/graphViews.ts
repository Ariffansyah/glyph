import type { GraphAlgorithm } from '#shared/types/graph'
import { bfsEngine } from '#shared/engines/bfsEngine'
import { dijkstraEngine } from '#shared/engines/dijkstraEngine'

export const graphViews = {
  bfs: { engine: bfsEngine, weighted: false, frontier: 'Antrean (FIFO)', order: 'Kiri = depan antrean', distance: 'Jarak (sisi)' },
  dijkstra: { engine: dijkstraEngine, weighted: true, frontier: 'Antrean prioritas', order: 'Kiri = jarak terkecil', distance: 'Jarak (bobot)' },
} as const satisfies Record<GraphAlgorithm, object>
