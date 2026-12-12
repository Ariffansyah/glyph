import { treeWeight } from '../engines/primEngine'
import type { Graph, GraphAlgorithm, GraphFrame } from '../types/graph'
import type { QuizQuestion } from '../types/quiz'
import { formatDistance } from '../utils/format'
import { pickOne, type Random, shuffle } from '../utils/random'
import { numberDistractors, withChoices } from './choices'
import {
  awayFromCurrent,
  distanceIn,
  figureOf,
  finalFrameOf,
  frameAt,
  openAround,
  otherNode,
  pathTo,
  runGraph,
  START,
  stepAt,
  weightOf,
} from './graphRun'

interface DistanceWording {
  readonly algorithm: GraphAlgorithm
  readonly prompt: (target: string) => string
  readonly route: string
  readonly unit: string
}

interface TreeWording {
  readonly algorithm: GraphAlgorithm
  readonly name: string
  readonly rival: GraphAlgorithm
  readonly order: string
  readonly orderReason: (order: string) => string
  readonly reach: (target: string, parent: string) => string
}

interface MoveWording {
  readonly algorithm: GraphAlgorithm
  readonly prompt: string
  readonly pool: (graph: Graph, frame: GraphFrame) => readonly string[]
}

interface RelaxWording {
  readonly algorithm: GraphAlgorithm
  readonly name: string
  readonly key: string
}

const BFS: TreeWording = {
  algorithm: 'bfs',
  name: 'BFS',
  rival: 'dfs',
  order: 'BFS dimulai dari A dan memeriksa tetangga urut abjad. Bagaimana urutan simpul diambil dari antrean?',
  orderReason: order => `Antrean menyelesaikan satu lapisan sebelum lapisan berikutnya: ${order}.`,
  reach: (target, parent) => `${target} pertama kali ditemukan saat ${parent} diambil dari antrean.`,
}

const DFS: TreeWording = {
  algorithm: 'dfs',
  name: 'DFS',
  rival: 'bfs',
  order: 'DFS dimulai dari A dan memeriksa tetangga urut abjad. Bagaimana urutan simpul pertama kali dikunjungi?',
  orderReason: order => `DFS masuk sedalam mungkin sebelum mundur: ${order}.`,
  reach: (target, parent) => `DFS masuk ke ${target} dari ${parent}, karena saat itu ${target} adalah tetangga pertama ${parent} yang belum dikunjungi.`,
}

export const bfsHopQuestion = (random: Random) => distanceQuestion(random, {
  algorithm: 'bfs',
  prompt: target => `BFS dimulai dari A. Berapa jarak terpendek ke ${target} dalam jumlah sisi?`,
  route: 'Jalur terbaik',
  unit: 'sisi',
})

export const dfsDepthQuestion = (random: Random) => distanceQuestion(random, {
  algorithm: 'dfs',
  prompt: target => `DFS dimulai dari A dan memeriksa tetangga urut abjad. Berapa kedalaman ${target} pada pohon DFS?`,
  route: 'Jalur di pohon DFS',
  unit: 'sisi',
})

export const dijkstraCostQuestion = (random: Random) => distanceQuestion(random, {
  algorithm: 'dijkstra',
  prompt: target => `Berapa jarak termurah dari A ke ${target}?`,
  route: 'Jalur terbaik',
  unit: 'total bobot',
})

export const bfsOrderQuestion = (random: Random) => orderQuestion(random, BFS)

export const bfsParentQuestion = (random: Random) => parentQuestion(random, BFS)

export const dfsOrderQuestion = (random: Random) => orderQuestion(random, DFS)

export const dfsParentQuestion = (random: Random) => parentQuestion(random, DFS)

export const dfsMoveQuestion = (random: Random) => moveQuestion(random, {
  algorithm: 'dfs',
  prompt: 'DFS memeriksa tetangga urut abjad. Dari simpul yang sedang diproses, ke simpul mana DFS bergerak berikutnya?',
  pool: awayFromCurrent,
})

export const dijkstraNextQuestion = (random: Random) => moveQuestion(random, {
  algorithm: 'dijkstra',
  prompt: 'Angka di bawah simpul adalah jarak sementara. Simpul mana yang ditetapkan final berikutnya? Jika seri, pilih urut abjad.',
  pool: openAround,
})

export const primNextQuestion = (random: Random) => moveQuestion(random, {
  algorithm: 'prim',
  prompt: 'Angka di bawah simpul adalah key. Simpul mana yang masuk pohon berikutnya? Jika seri, pilih urut abjad.',
  pool: openAround,
})

export const dijkstraRelaxQuestion = (random: Random) => relaxQuestion(random, { algorithm: 'dijkstra', name: 'Dijkstra', key: 'dist' })

export const primRelaxQuestion = (random: Random) => relaxQuestion(random, { algorithm: 'prim', name: 'Prim', key: 'key' })

export function primTotalQuestion(random: Random): QuizQuestion {
  const run = runGraph(random, 'prim')
  const total = treeWeight(run.final)
  const edges = Object.entries(run.final.parents).map(([node, parent]) => `${parent}–${node} (${run.final.distances[node]})`)
  return {
    prompt: 'Prim membangun pohon merentang minimum dari A. Berapa total bobot pohon itu?',
    ...withChoices(random, String(total), numberDistractors(total)),
    explanation: `Sisi pohon: ${edges.join(', ')}. Totalnya ${total}.`,
    figure: figureOf(run, frameAt(run.steps, 0)),
  }
}

function distanceQuestion(random: Random, wording: DistanceWording): QuizQuestion {
  const run = runGraph(random, wording.algorithm)
  const target = otherNode(random, run.graph)
  const distance = run.final.distances[target] ?? 0
  return {
    prompt: wording.prompt(target),
    ...withChoices(random, String(distance), numberDistractors(distance)),
    explanation: `${wording.route}: ${pathTo(run.final.parents, target).join(' → ')}, dengan ${distance} ${wording.unit}.`,
    figure: figureOf(run, frameAt(run.steps, 0)),
  }
}

function orderQuestion(random: Random, wording: TreeWording): QuizQuestion {
  const run = runGraph(random, wording.algorithm)
  const rest = run.final.settled.slice(1)
  const correct = run.final.settled.join(' → ')
  const shuffled = Array.from({ length: 4 }, () => [START, ...shuffle(random, rest)])
  const variants = [finalFrameOf(run, wording.rival).settled, [...run.graph.nodes].sort(), [START, ...[...rest].reverse()], ...shuffled]
  return {
    prompt: wording.order,
    ...withChoices(random, correct, variants.map(nodes => nodes.join(' → '))),
    explanation: wording.orderReason(correct),
    figure: figureOf(run, frameAt(run.steps, 0)),
  }
}

function parentQuestion(random: Random, wording: TreeWording): QuizQuestion {
  const run = runGraph(random, wording.algorithm)
  const target = otherNode(random, run.graph)
  const parent = run.final.parents[target] ?? START
  return {
    prompt: `Pada pohon ${wording.name} dari A, simpul mana yang menjadi induk ${target}?`,
    ...withChoices(random, parent, run.graph.nodes.filter(node => node !== target)),
    explanation: wording.reach(target, parent),
    figure: figureOf(run, frameAt(run.steps, 0)),
  }
}

function moveQuestion(random: Random, wording: MoveWording): QuizQuestion {
  const run = runGraph(random, wording.algorithm)
  const index = pickOne(random, run.steps.flatMap((step, position) => (step.kind === 'focus' && position > 1 ? [position] : [])))
  const before = frameAt(run.steps, index - 1)
  const step = stepAt(run.steps, index)
  return {
    prompt: wording.prompt,
    ...withChoices(random, step.frame.current ?? START, wording.pool(run.graph, before)),
    explanation: step.note,
    figure: figureOf(run, before),
  }
}

function relaxQuestion(random: Random, { algorithm, name, key }: RelaxWording): QuizQuestion {
  const run = runGraph(random, algorithm)
  const index = pickOne(random, run.steps.flatMap((step, position) => (step.frame.activeEdge ? [position] : [])))
  const step = stepAt(run.steps, index)
  const { from, to } = step.frame.activeEdge ?? { from: START, to: START }
  const before = frameAt(run.steps, index - 1)
  const weight = weightOf(run.graph, from, to)
  const base = distanceIn(before, from)
  const known = formatDistance(distanceIn(before, to))
  const result = distanceIn(step.frame, to)
  return {
    prompt: `${name} memeriksa sisi ${from}→${to} dengan bobot ${weight}. Saat ini ${key}[${from}] = ${base} dan ${key}[${to}] = ${known}. Berapa ${key}[${to}] setelah langkah ini?`,
    ...withChoices(random, String(result), [known, String(base + weight), String(weight), ...numberDistractors(result)]),
    explanation: step.note,
    figure: figureOf(run, before),
  }
}
