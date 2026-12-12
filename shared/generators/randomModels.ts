import type { Dfa } from '../types/automaton'
import type { Graph, GraphEdge } from '../types/graph'
import { pickOne, type Random, randomInt, shuffle } from '../utils/random'

const NODE_NAMES = ['A', 'B', 'C', 'D', 'E', 'F', 'G']
const ALPHABET = ['a', 'b']

export function randomGraph(random: Random, size: number, maxWeight: number): Graph {
  const nodes = NODE_NAMES.slice(0, size)
  const weigh = (from: string, to: string): GraphEdge => ({ from, to, weight: randomInt(random, 1, maxWeight) })
  const tree = nodes.slice(1).map((node, index) => weigh(pickOne(random, nodes.slice(0, index + 1)), node))
  const used = new Set(tree.map(edge => pairKey(edge.from, edge.to)))
  const extras = shuffle(random, allPairs(nodes))
    .filter(([from, to]) => !used.has(pairKey(from, to)))
    .slice(0, size - 2)
    .map(([from, to]) => weigh(from, to))
  return { nodes, edges: [...tree, ...extras] }
}

export function randomDfa(random: Random, size: number): Dfa {
  const states = Array.from({ length: size }, (_, index) => `q${index}`)
  const transitions = states.flatMap(from => ALPHABET.map(symbol => ({ from, symbol, to: pickOne(random, states) })))
  const accepting = shuffle(random, states).slice(0, randomInt(random, 1, size - 1))
  return { states, alphabet: ALPHABET, start: 'q0', accepting, transitions }
}

export function randomWord(random: Random, length: number): string {
  return Array.from({ length }, () => pickOne(random, ALPHABET)).join('')
}

function allPairs(nodes: readonly string[]): [string, string][] {
  return nodes.flatMap((from, index) => nodes.slice(index + 1).map((to): [string, string] => [from, to]))
}

function pairKey(from: string, to: string): string {
  return [from, to].sort().join(' ')
}
