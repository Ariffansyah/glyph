export interface Place {
  readonly name: string
  readonly x: number
  readonly y: number
}

interface CaseBase {
  readonly id: string
  readonly title: string
  readonly setting: string
  readonly story: readonly string[]
  readonly task: string
  readonly insight: string
  readonly source: string
}

interface MapCaseBase extends CaseBase {
  readonly places: Readonly<Record<string, Place>>
}

export interface RouteCase extends MapCaseBase {
  readonly kind: 'route'
  readonly topic: 'bfs' | 'dijkstra'
  readonly start: string
  readonly goal: string
  readonly unit: string
}

export interface ReachCase extends MapCaseBase {
  readonly kind: 'reach'
  readonly topic: 'dfs'
  readonly start: string
}

export interface TreeCase extends MapCaseBase {
  readonly kind: 'tree'
  readonly topic: 'prim'
  readonly unit: string
}

export interface WordsCase extends CaseBase {
  readonly kind: 'words'
  readonly topic: 'dfa'
  readonly words: readonly string[]
  readonly symbols: Readonly<Record<string, string>>
}

export type MapCase = RouteCase | ReachCase | TreeCase

export type StudyCase = MapCase | WordsCase

export interface CaseVerdict {
  readonly solved: boolean
  readonly title: string
  readonly detail: string
}
