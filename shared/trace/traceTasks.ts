import { neighborsOf } from '../engines/graphTrace'
import type { AutomatonStep, Dfa } from '../types/automaton'
import type { Graph, GraphAlgorithm, GraphStep } from '../types/graph'

export interface TraceTask {
  readonly step: number
  readonly prompt: string
  readonly answer: string
  readonly options: readonly string[] | null
  readonly hint: string
}

interface GraphWording {
  readonly pick: string
  readonly pickHint: string
  readonly measure?: Measure
}

interface Measure {
  readonly prompt: (from: string, to: string, weight: number) => string
  readonly hint: (from: string, to: string, weight: number) => string
}

const NO_MOVE = 'Tidak ada transisi'

const VERDICTS = ['Diterima', 'Ditolak']

const WORDING: Readonly<Record<GraphAlgorithm, GraphWording>> = {
  bfs: {
    pick: 'Simpul mana yang diambil dari depan antrean?',
    pickHint: 'Antrean bersifat FIFO: ambil simpul paling kiri di antrean.',
    measure: {
      prompt: (from, to) => `${from} memeriksa tetangganya, ${to}. Berapa jarak[${to}] setelah langkah ini?`,
      hint: from => `Jika belum ditemukan, jaraknya jarak[${from}] + 1. Jika sudah ditemukan, jaraknya tidak berubah.`,
    },
  },
  dfs: {
    pick: 'DFS bergerak ke simpul mana berikutnya?',
    pickHint: 'Dari simpul sekarang, masuki tetangga pertama (urut abjad) yang belum dikunjungi. Jika semuanya sudah dikunjungi, mundur ke induknya.',
  },
  dijkstra: {
    pick: 'Simpul mana yang ditetapkan final berikutnya?',
    pickHint: 'Pilih simpul belum final dengan jarak sementara terkecil. Jika seri, pilih urut abjad.',
    measure: {
      prompt: (from, to, weight) => `Relaksasi ${from}→${to} dengan bobot ${weight}. Berapa dist[${to}] setelah langkah ini?`,
      hint: (from, to, weight) => `Hitung dist[${from}] + ${weight}, lalu ambil yang lebih kecil dibanding dist[${to}].`,
    },
  },
  prim: {
    pick: 'Simpul mana yang masuk pohon berikutnya?',
    pickHint: 'Pilih simpul di luar pohon dengan key terkecil. Jika seri, pilih urut abjad.',
    measure: {
      prompt: (from, to, weight) => `${from} sudah di pohon. Periksa sisi ${from}–${to} dengan bobot ${weight}. Berapa key[${to}] setelah langkah ini?`,
      hint: (_from, to, weight) => `key[${to}] menjadi ${weight} hanya jika ${weight} lebih kecil dari key[${to}] sekarang. Prim tidak menjumlahkan jarak dari simpul awal.`,
    },
  },
}

export function graphTasks(algorithm: GraphAlgorithm, graph: Graph, steps: readonly GraphStep[]): TraceTask[] {
  const { pick, pickHint, measure } = WORDING[algorithm]
  return steps.flatMap((step, index): TraceTask[] => {
    if (step.kind === 'focus' && index > 1) {
      return [{ step: index, prompt: pick, answer: step.frame.current ?? '', options: graph.nodes, hint: pickHint }]
    }
    return step.frame.activeEdge && measure ? [measureTask(graph, measure, step, index)] : []
  })
}

function measureTask(graph: Graph, measure: Measure, step: GraphStep, index: number): TraceTask {
  const { from, to } = step.frame.activeEdge ?? { from: '', to: '' }
  const weight = neighborsOf(graph, from).find(neighbor => neighbor.node === to)?.weight ?? 0
  return {
    step: index,
    prompt: measure.prompt(from, to, weight),
    answer: String(step.frame.distances[to]),
    options: null,
    hint: measure.hint(from, to, weight),
  }
}

export function automatonTasks(dfa: Dfa, word: string, steps: readonly AutomatonStep[]): TraceTask[] {
  const symbols = [...word]
  return steps.flatMap((step, index): TraceTask[] => {
    const before = steps[index - 1]
    if (!before) return []
    const symbol = symbols[before.frame.head]
    if (symbol === undefined) return [verdictTask(step, index)]
    return [{
      step: index,
      prompt: `DFA di ${before.frame.state} membaca "${symbol}". Pindah ke state mana?`,
      answer: step.kind === 'update' ? step.frame.state : NO_MOVE,
      options: [...dfa.states, NO_MOVE],
      hint: 'Cari baris state sekarang dan kolom simbol yang dibaca pada tabel δ.',
    }]
  })
}

function verdictTask(step: AutomatonStep, index: number): TraceTask {
  return {
    step: index,
    prompt: `Input habis di ${step.frame.state}. Diterima atau ditolak?`,
    answer: step.kind === 'accept' ? 'Diterima' : 'Ditolak',
    options: VERDICTS,
    hint: 'String diterima jika state terakhir adalah state penerima, yang bergaris ganda.',
  }
}
