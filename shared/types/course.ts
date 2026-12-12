import type { Topic } from './topic'

export type LessonBlock =
  | { readonly kind: 'text', readonly text: string }
  | { readonly kind: 'points', readonly items: readonly string[] }
  | { readonly kind: 'code', readonly code: string }
  | { readonly kind: 'demo', readonly presetId: string }

export interface Lesson {
  readonly id: string
  readonly title: string
  readonly summary: string
  readonly blocks: readonly LessonBlock[]
}

export interface Track {
  readonly topic: Topic
  readonly label: string
  readonly title: string
  readonly summary: string
  readonly lessons: readonly Lesson[]
}

export interface ChallengeCase {
  readonly args: readonly unknown[]
  readonly expected: unknown
}

export interface Challenge {
  readonly id: string
  readonly topic: Topic
  readonly title: string
  readonly entry: string
  readonly brief: readonly string[]
  readonly example: string
  readonly starter: string
  readonly cases: (seed: number) => readonly ChallengeCase[]
}

export interface Progress {
  readonly items: readonly string[]
  readonly xp: number
}

export interface LeaderboardEntry {
  readonly username: string
  readonly xp: number
  readonly items: number
}
