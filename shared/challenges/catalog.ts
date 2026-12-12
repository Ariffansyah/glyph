import { bfsEngine } from '../engines/bfsEngine'
import { dfaEngine } from '../engines/dfaEngine'
import { dfsEngine } from '../engines/dfsEngine'
import { dijkstraEngine } from '../engines/dijkstraEngine'
import { neighborsOf } from '../engines/graphTrace'
import { primEngine, treeWeight } from '../engines/primEngine'
import { randomDfa, randomGraph, randomWord } from '../generators/randomModels'
import type { Dfa } from '../types/automaton'
import type { Challenge, ChallengeCase } from '../types/course'
import type { Graph, GraphEngine } from '../types/graph'
import { createRandom, pickOne, type Random, randomInt } from '../utils/random'

const CASE_COUNT = 4

const bfsOrder: Challenge = {
  id: 'urutan-bfs',
  topic: 'bfs',
  title: 'Urutan kunjungan BFS',
  entry: 'bfsOrder',
  brief: [
    'Tulis fungsi bfsOrder(graph, start) yang mengembalikan array simpul sesuai urutan diambil dari antrean.',
    'graph adalah objek daftar tetangga. Setiap daftar sudah urut abjad, dan tetangga harus diperiksa sesuai urutan itu.',
    'Semua simpul terhubung, jadi hasilnya memuat semua simpul.',
  ],
  example: 'bfsOrder(\n  { A: [\'B\', \'C\'], B: [\'A\', \'D\'],\n    C: [\'A\'], D: [\'B\'] },\n  \'A\',\n)\nhasil: [\'A\', \'B\', \'C\', \'D\']',
  starter: 'function bfsOrder(graph, start) {\n  const order = []\n  return order\n}\n',
  cases: visitOrderCases(bfsEngine),
}

const dfsOrder: Challenge = {
  id: 'urutan-dfs',
  topic: 'dfs',
  title: 'Urutan kunjungan DFS',
  entry: 'dfsOrder',
  brief: [
    'Tulis fungsi dfsOrder(graph, start) yang mengembalikan array simpul sesuai urutan pertama kali dikunjungi DFS.',
    'graph adalah objek daftar tetangga. Setiap daftar sudah urut abjad. DFS masuk ke tetangga pertama yang belum dikunjungi, sedalam mungkin, lalu mundur saat buntu.',
    'Semua simpul terhubung, jadi hasilnya memuat semua simpul.',
  ],
  example: 'dfsOrder(\n  { A: [\'B\', \'C\'], B: [\'A\', \'D\'],\n    C: [\'A\'], D: [\'B\'] },\n  \'A\',\n)\nhasil: [\'A\', \'B\', \'D\', \'C\']',
  starter: 'function dfsOrder(graph, start) {\n  const order = []\n  return order\n}\n',
  cases: visitOrderCases(dfsEngine),
}

const shortestDistances: Challenge = {
  id: 'jarak-dijkstra',
  topic: 'dijkstra',
  title: 'Jarak termurah',
  entry: 'shortestDistances',
  brief: [
    'Tulis fungsi shortestDistances(graph, start) yang mengembalikan objek berisi jarak termurah dari start ke setiap simpul.',
    'graph memetakan setiap simpul ke objek tetangga beserta bobotnya. Semua bobot bilangan bulat positif dan semua simpul terhubung.',
  ],
  example: 'shortestDistances(\n  { A: { B: 4, C: 1 }, B: { A: 4, C: 2 },\n    C: { A: 1, B: 2 } },\n  \'A\',\n)\nhasil: { A: 0, B: 3, C: 1 }',
  starter: 'function shortestDistances(graph, start) {\n  const dist = { [start]: 0 }\n  return dist\n}\n',
  cases: seed => casesFrom(seed, (random) => {
    const graph = randomGraph(random, randomInt(random, 4, 7), 9)
    const start = pickOne(random, graph.nodes)
    return { args: [weightedLists(graph), start], expected: dijkstraEngine(graph, start).at(-1)?.frame.distances }
  }),
}

const spanningWeight: Challenge = {
  id: 'bobot-mst',
  topic: 'prim',
  title: 'Bobot pohon merentang minimum',
  entry: 'mstWeight',
  brief: [
    'Tulis fungsi mstWeight(graph) yang mengembalikan total bobot pohon merentang minimum (MST).',
    'graph memetakan setiap simpul ke objek tetangga beserta bobotnya. Semua bobot bilangan bulat positif dan semua simpul terhubung.',
    'Prim boleh dimulai dari simpul mana saja, karena total bobot MST selalu sama.',
  ],
  example: 'mstWeight(\n  { A: { B: 4, C: 1 }, B: { A: 4, C: 2 },\n    C: { A: 1, B: 2 } },\n)\nhasil: 3',
  starter: 'function mstWeight(graph) {\n  let total = 0\n  return total\n}\n',
  cases: seed => casesFrom(seed, (random) => {
    const graph = randomGraph(random, randomInt(random, 4, 7), 9)
    const final = primEngine(graph, pickOne(random, graph.nodes)).at(-1)?.frame
    return { args: [weightedLists(graph)], expected: final ? treeWeight(final) : 0 }
  }),
}

const accepts: Challenge = {
  id: 'jalankan-dfa',
  topic: 'dfa',
  title: 'Jalankan DFA',
  entry: 'accepts',
  brief: [
    'Tulis fungsi accepts(dfa, word) yang mengembalikan true jika DFA menerima word, dan false jika tidak.',
    'dfa.delta[state][simbol] berisi state tujuan. Semua transisi terdefinisi, dan word hanya berisi a dan b.',
  ],
  example: 'accepts(\n  { start: \'q0\', accept: [\'q1\'],\n    delta: { q0: { a: \'q1\', b: \'q0\' },\n             q1: { a: \'q1\', b: \'q0\' } } },\n  \'ba\',\n)\nhasil: true',
  starter: 'function accepts(dfa, word) {\n  let state = dfa.start\n  return false\n}\n',
  cases: seed => casesFrom(seed, (random) => {
    const dfa = randomDfa(random, randomInt(random, 2, 4))
    const word = randomWord(random, randomInt(random, 0, 8))
    return { args: [deltaTable(dfa), word], expected: dfaEngine(dfa, word).at(-1)?.kind === 'accept' }
  }),
}

export const challenges: readonly Challenge[] = [bfsOrder, dfsOrder, shortestDistances, spanningWeight, accepts]

export function findChallenge(id: string): Challenge | undefined {
  return challenges.find(challenge => challenge.id === id)
}

function casesFrom(seed: number, makeCase: (random: Random) => ChallengeCase): ChallengeCase[] {
  const random = createRandom(seed)
  return Array.from({ length: CASE_COUNT }, () => makeCase(random))
}

function visitOrderCases(engine: GraphEngine) {
  return (seed: number) => casesFrom(seed, (random) => {
    const graph = randomGraph(random, randomInt(random, 4, 7), 1)
    const start = pickOne(random, graph.nodes)
    return { args: [neighborLists(graph), start], expected: engine(graph, start).at(-1)?.frame.settled }
  })
}

function neighborLists(graph: Graph) {
  return Object.fromEntries(graph.nodes.map(node => [node, neighborsOf(graph, node).map(neighbor => neighbor.node)]))
}

function weightedLists(graph: Graph) {
  return Object.fromEntries(graph.nodes.map(node => [node, Object.fromEntries(neighborsOf(graph, node).map(({ node: next, weight }) => [next, weight]))]))
}

function deltaTable(dfa: Dfa) {
  const delta = Object.fromEntries(dfa.states.map(state => [
    state,
    Object.fromEntries(dfa.transitions.filter(move => move.from === state).map(move => [move.symbol, move.to])),
  ]))
  return { start: dfa.start, accept: dfa.accepting, delta }
}
