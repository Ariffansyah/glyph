import { MAX_SCORE } from '../battles/evaluate'
import type { Difficulty } from '../types/battle'
import type { DuelPhase } from '../types/duel'

export const COUNTDOWN_MS = 5_000
export const STALE_MS = 15_000
export const DUEL_MS: Readonly<Record<Difficulty, number>> = { Mudah: 180_000, Sedang: 300_000, Sulit: 420_000 }

export interface DuelClock {
  readonly hostSeenAt: number
  readonly startsAt: number | null
  readonly endsAt: number | null
}

export interface DuelBest {
  readonly score: number
  readonly at: number
}

export function isOnline(seenAt: number | null, now: number): boolean {
  return seenAt !== null && now - seenAt < STALE_MS
}

export function finishAt(endsAt: number, bests: readonly DuelBest[]): number {
  return Math.min(endsAt, ...bests.filter(best => best.score === MAX_SCORE).map(best => best.at))
}

export function duelPhase(clock: DuelClock, bests: readonly DuelBest[], now: number): DuelPhase {
  if (clock.startsAt === null) return isOnline(clock.hostSeenAt, now) ? 'waiting' : 'expired'
  if (now < clock.startsAt) return 'countdown'
  return now >= finishAt(clock.endsAt ?? clock.startsAt, bests) ? 'finished' : 'live'
}

// Higher score wins; a tie goes to whoever reached that score first, and nobody wins at zero.
export function duelWinner<TPlayer extends DuelBest>(players: readonly TPlayer[]): TPlayer | null {
  const [first, second] = [...players].sort((left, right) => right.score - left.score || left.at - right.at)
  if (!first || first.score === 0) return null
  return second?.score === first.score && second.at === first.at ? null : first
}
