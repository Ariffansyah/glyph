import { studyCases } from '#shared/cases/catalog'
import { challenges } from '#shared/challenges/catalog'
import { itemIds, XP } from '#shared/course/catalog'
import type { Track } from '#shared/types/course'
import type { GlyphName } from './glyphs'

interface TrackStep {
  readonly itemId: string
  readonly kind: string
  readonly title: string
  readonly to: string
  readonly xp: number
  readonly icon: GlyphName
}

export function trackSteps(track: Track): TrackStep[] {
  const lessons = track.lessons.map((lesson, index) => ({
    itemId: itemIds.lesson(lesson),
    kind: `Pelajaran ${index + 1}`,
    title: lesson.title,
    to: `/belajar/${track.topic}/${lesson.id}`,
    xp: XP.lesson,
    icon: 'book' as const,
  }))
  const lab = { itemId: itemIds.trace(track.topic), kind: 'Lab hitung', title: `Jalankan ${track.label} sendiri`, to: `/lab/${track.topic}`, xp: XP.trace, icon: 'pencil' as const }
  const quiz = { itemId: itemIds.quiz(track.topic), kind: 'Latihan', title: 'Prediksi langkah', to: `/latihan/${track.topic}`, xp: XP.quiz, icon: 'question' as const }
  const cases = studyCases
    .filter(studyCase => studyCase.topic === track.topic)
    .map(studyCase => ({ itemId: itemIds.case(studyCase), kind: 'Studi kasus', title: studyCase.title, to: `/kasus/${studyCase.id}`, xp: XP.case, icon: 'pin' as const }))
  const coding = challenges
    .filter(challenge => challenge.topic === track.topic)
    .map(challenge => ({ itemId: itemIds.challenge(challenge), kind: 'Tantangan', title: challenge.title, to: `/tantangan/${challenge.id}`, xp: XP.challenge, icon: 'prompt' as const }))
  return [...lessons, lab, quiz, ...cases, ...coding]
}

export function trackStatus(track: Track, completed: ReadonlySet<string>) {
  const steps = trackSteps(track).map(step => ({ ...step, done: completed.has(step.itemId) }))
  const doneCount = steps.filter(step => step.done).length
  return { steps, doneCount, earned: doneCount === steps.length }
}

export function nextStepAfter(track: Track, itemId: string): TrackStep | undefined {
  const steps = trackSteps(track)
  return steps[steps.findIndex(step => step.itemId === itemId) + 1]
}
