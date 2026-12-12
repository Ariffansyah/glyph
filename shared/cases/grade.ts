import { bfsEngine } from '../engines/bfsEngine'
import { dfaEngine } from '../engines/dfaEngine'
import { dfsEngine } from '../engines/dfsEngine'
import { graphAlgorithms } from '../engines/graphAlgorithms'
import { neighborsOf } from '../engines/graphTrace'
import { primEngine, treeWeight } from '../engines/primEngine'
import type { Dfa } from '../types/automaton'
import type { Graph, GraphEdge } from '../types/graph'
import type { CaseVerdict, MapCase, ReachCase, RouteCase, StudyCase, TreeCase, WordsCase } from '../types/studyCase'
import { parseDfa } from '../validators/automatonValidator'
import { parseGraph } from '../validators/graphValidator'

const MAX_ANSWER = 30

export function caseGraph(studyCase: MapCase): Graph {
  const parsed = parseGraph(studyCase.source)
  if (!parsed.ok) throw new Error(`Peta studi kasus ${studyCase.id} tidak valid: ${parsed.errors.join(' ')}`)
  return parsed.value
}

export function caseDfa(studyCase: WordsCase): Dfa {
  const parsed = parseDfa(studyCase.source)
  if (!parsed.ok) throw new Error(`DFA studi kasus ${studyCase.id} tidak valid: ${parsed.errors.join(' ')}`)
  return parsed.value
}

export function edgeKey(edge: Pick<GraphEdge, 'from' | 'to'>): string {
  return [edge.from, edge.to].sort().join(' ')
}

export function placeName(studyCase: MapCase, node: string): string {
  return studyCase.places[node]?.name ?? node
}

export function routeCost(studyCase: RouteCase, path: readonly string[]): number | undefined {
  const graph = caseGraph(studyCase)
  const { weighted } = graphAlgorithms[studyCase.topic]
  let total = 0
  for (const [index, node] of path.slice(1).entries()) {
    const hop = neighborsOf(graph, path[index] ?? '').find(next => next.node === node)
    if (!hop) return undefined
    total += weighted ? hop.weight : 1
  }
  return total
}

export function reachable(studyCase: ReachCase): readonly string[] {
  return dfsEngine(caseGraph(studyCase), studyCase.start).at(-1)?.frame.settled ?? []
}

export function wordVerdicts(studyCase: WordsCase): boolean[] {
  const dfa = caseDfa(studyCase)
  return studyCase.words.map(word => dfaEngine(dfa, word).at(-1)?.kind === 'accept')
}

export function gradeCase(studyCase: StudyCase, answer: unknown): CaseVerdict {
  if (studyCase.kind === 'words') return gradeWords(studyCase, Array.isArray(answer) ? answer : [])
  const picks = textList(answer)
  if (studyCase.kind === 'route') return gradeRoute(studyCase, picks)
  if (studyCase.kind === 'reach') return gradeReach(studyCase, picks)
  return gradeTree(studyCase, picks)
}

function gradeRoute(studyCase: RouteCase, path: readonly string[]): CaseVerdict {
  const { start, goal, unit } = studyCase
  const complete = path[0] === start && path.at(-1) === goal && new Set(path).size === path.length
  const cost = complete ? routeCost(studyCase, path) : undefined
  if (cost === undefined) {
    return { solved: false, title: 'Rute belum sampai', detail: `Mulai dari ${placeName(studyCase, start)}, lalu sambung titik yang terhubung langsung sampai ${placeName(studyCase, goal)}.` }
  }

  const best = graphAlgorithms[studyCase.topic].engine(caseGraph(studyCase), start).at(-1)?.frame.distances[goal] ?? Infinity
  if (cost > best) {
    return { solved: false, title: 'Masih ada rute yang lebih baik', detail: `Rutemu ${cost} ${unit}, padahal ada rute yang hanya ${best} ${unit}. Coba cari lagi.` }
  }
  return { solved: true, title: 'Rute terbaik!', detail: `Total ${cost} ${unit}. Tidak ada rute yang lebih baik.` }
}

function gradeReach(studyCase: ReachCase, nodes: readonly string[]): CaseVerdict {
  const lit = new Set(reachable(studyCase))
  const marked = new Set([studyCase.start, ...nodes])
  const extra = [...marked].filter(node => !lit.has(node)).length
  const missing = [...lit].filter(node => !marked.has(node)).length
  const source = placeName(studyCase, studyCase.start)
  if (extra === 0 && missing === 0) {
    return { solved: true, title: 'Tepat!', detail: `${lit.size} titik tersambung ke ${source}.` }
  }

  const problems = [
    extra > 0 ? `${extra} titik yang kamu tandai tidak tersambung ke ${source}` : '',
    missing > 0 ? `${missing} titik yang tersambung belum kamu tandai` : '',
  ].filter(problem => problem !== '')
  return { solved: false, title: 'Belum tepat', detail: `${problems.join(', dan ')}. Telusuri kabelnya dari ${source}.` }
}

function gradeTree(studyCase: TreeCase, keys: readonly string[]): CaseVerdict {
  const graph = caseGraph(studyCase)
  const picked = new Set(keys)
  const chosen = graph.edges.filter(edge => picked.has(edgeKey(edge)))
  const first = graph.nodes[0] ?? ''
  const joined = bfsEngine({ nodes: graph.nodes, edges: chosen }, first).at(-1)?.frame.settled.length ?? 0
  const size = graph.nodes.length
  if (joined < size) {
    return { solved: false, title: 'Belum tersambung semua', detail: `Semua ${size} titik harus berada dalam satu jaringan. Masih ada titik yang terpisah.` }
  }
  if (chosen.length >= size) {
    return { solved: false, title: 'Ada kabel yang berlebih', detail: `${size} titik cukup disambung dengan ${size - 1} kabel. Kabel tambahan membentuk putaran dan hanya menambah biaya.` }
  }

  const { unit } = studyCase
  const total = chosen.reduce((sum, edge) => sum + edge.weight, 0)
  const cheapest = primEngine(graph, first).at(-1)?.frame
  const best = cheapest ? treeWeight(cheapest) : 0
  if (total > best) {
    return { solved: false, title: 'Masih bisa lebih hemat', detail: `Jaringanmu menghabiskan ${total} ${unit}, padahal semua titik bisa tersambung dengan ${best} ${unit}.` }
  }
  return { solved: true, title: 'Biaya paling hemat!', detail: `Total ${total} ${unit}. Tidak ada jaringan yang lebih murah.` }
}

function gradeWords(studyCase: WordsCase, guesses: readonly unknown[]): CaseVerdict {
  const truth = wordVerdicts(studyCase)
  const wrong = truth.filter((verdict, index) => guesses[index] !== verdict).length
  if (wrong === 0) return { solved: true, title: 'Semua tebakan tepat!', detail: `${truth.length} urutan koin ditebak dengan benar.` }
  return { solved: false, title: 'Belum tepat', detail: `${wrong} dari ${truth.length} tebakan belum tepat. Mulai dari ${caseDfa(studyCase).start} dan ikuti panahnya satu koin demi satu koin.` }
}

function textList(value: unknown): readonly string[] {
  if (!Array.isArray(value) || value.length > MAX_ANSWER) return []
  return value.every(item => typeof item === 'string') ? value : []
}
