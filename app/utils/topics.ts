import type { Topic } from '#shared/types/topic'

interface TopicInfo {
  readonly label: string
  readonly title: string
  readonly summary: string
}

export const topics: Readonly<Record<Topic, TopicInfo>> = {
  bfs: { label: 'BFS', title: 'Breadth-First Search', summary: 'Menjelajah graf lapis demi lapis dengan antrean FIFO, lalu menemukan jalur dengan sisi paling sedikit.' },
  dijkstra: { label: 'Dijkstra', title: 'Algoritma Dijkstra', summary: 'Mencari jalur termurah pada graf berbobot dengan relaksasi dan antrean prioritas. Bobot sisi harus positif.' },
  dfa: { label: 'DFA', title: 'Deterministic Finite Automaton', summary: 'Membaca string simbol demi simbol. Setiap pasangan state dan simbol punya paling banyak satu transisi.' },
}
