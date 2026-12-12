import type { Battle } from '../types/battle'
import type { Challenge, Lesson, Track } from '../types/course'
import type { StudyCase } from '../types/studyCase'
import type { Topic } from '../types/topic'
import { bfsLessons } from './lessons/bfsLessons'
import { dfaLessons } from './lessons/dfaLessons'
import { dfsLessons } from './lessons/dfsLessons'
import { dijkstraLessons } from './lessons/dijkstraLessons'
import { primLessons } from './lessons/primLessons'

export const XP = { lesson: 10, trace: 40, quiz: 30, case: 40, challenge: 50, battle: 30 } as const

export const tracksByTopic: Readonly<Record<Topic, Track>> = {
  bfs: {
    topic: 'bfs',
    label: 'BFS',
    title: 'Breadth-First Search',
    summary: 'Menjelajah graf lapis demi lapis dengan antrean FIFO, lalu menemukan jalur dengan sisi paling sedikit.',
    lessons: bfsLessons,
  },
  dfs: {
    topic: 'dfs',
    label: 'DFS',
    title: 'Depth-First Search',
    summary: 'Menelusuri satu cabang sedalam mungkin dengan tumpukan LIFO, lalu mundur saat buntu dan mencoba cabang lain.',
    lessons: dfsLessons,
  },
  dijkstra: {
    topic: 'dijkstra',
    label: 'Dijkstra',
    title: 'Algoritma Dijkstra',
    summary: 'Mencari jalur termurah pada graf berbobot dengan relaksasi dan antrean prioritas. Bobot sisi harus positif.',
    lessons: dijkstraLessons,
  },
  prim: {
    topic: 'prim',
    label: 'Prim',
    title: 'Algoritma Prim',
    summary: 'Menyambung semua simpul dengan total bobot terkecil. Pohon merentang minimum dibangun dengan menambah sisi termurah setiap langkah.',
    lessons: primLessons,
  },
  dfa: {
    topic: 'dfa',
    label: 'DFA',
    title: 'Deterministic Finite Automaton',
    summary: 'Membaca string simbol demi simbol. Setiap pasangan state dan simbol punya paling banyak satu transisi.',
    lessons: dfaLessons,
  },
}

export const tracks: readonly Track[] = Object.values(tracksByTopic)

export const itemIds = {
  lesson: (lesson: Lesson) => `lesson:${lesson.id}`,
  trace: (topic: Topic) => `trace:${topic}`,
  quiz: (topic: Topic) => `quiz:${topic}`,
  case: (studyCase: StudyCase) => `case:${studyCase.id}`,
  challenge: (challenge: Challenge) => `challenge:${challenge.id}`,
  battle: (battle: Battle) => `battle:${battle.id}`,
}

export function findTrack(topic: string): Track | undefined {
  return tracks.find(track => track.topic === topic)
}

export function findLesson(lessonId: string): Lesson | undefined {
  return tracks.flatMap(track => track.lessons).find(lesson => lesson.id === lessonId)
}
