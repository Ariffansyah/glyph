import type { Topic } from '#shared/types/topic'

interface TopicInfo {
  readonly label: string
  readonly title: string
  readonly summary: string
}

export const topics: Readonly<Record<Topic, TopicInfo>> = {
  bfs: { label: 'BFS', title: 'Breadth-First Search', summary: 'Jelajahi graf selapis demi selapis pakai antrean FIFO, sampai ketemu jalur dengan sisi paling sedikit.' },
  dijkstra: { label: 'Dijkstra', title: 'Algoritma Dijkstra', summary: 'Cari jalur termurah di graf berbobot pakai relaksasi dan antrean prioritas. Bobot sisinya harus positif.' },
  dfa: { label: 'DFA', title: 'Deterministic Finite Automaton', summary: 'Baca string satu simbol demi satu simbol. Tiap pasangan state dan simbol cuma boleh punya satu transisi.' },
}
