import { describe, expect, it } from 'vitest'
import { COUNTDOWN_MS, duelPhase, duelWinner, finishAt, isOnline, STALE_MS } from '../shared/duels/rules'

const START = 1_000_000
const clock = { hostSeenAt: START, startsAt: START + COUNTDOWN_MS, endsAt: START + COUNTDOWN_MS + 180_000 }

describe('duel phases', () => {
  it('waits while the host is online and expires once they leave', () => {
    const waiting = { hostSeenAt: START, startsAt: null, endsAt: null }
    expect(duelPhase(waiting, [], START + STALE_MS - 1)).toBe('waiting')
    expect(duelPhase(waiting, [], START + STALE_MS)).toBe('expired')
  })

  it('counts down, goes live, and finishes at the deadline', () => {
    expect(duelPhase(clock, [], START + 1)).toBe('countdown')
    expect(duelPhase(clock, [], START + COUNTDOWN_MS)).toBe('live')
    expect(duelPhase(clock, [{ score: 900, at: START + 9_000 }], START + 100_000)).toBe('live')
    expect(duelPhase(clock, [], START + COUNTDOWN_MS + 180_000)).toBe('finished')
  })

  it('ends early at the first perfect score', () => {
    const bests = [{ score: 1000, at: START + 40_000 }, { score: 700, at: START + 20_000 }]
    expect(finishAt(clock.endsAt, bests)).toBe(START + 40_000)
    expect(duelPhase(clock, bests, START + 40_000)).toBe('finished')
  })

  it('treats a player as online only while they keep syncing', () => {
    expect(isOnline(START, START + STALE_MS - 1)).toBe(true)
    expect(isOnline(START, START + STALE_MS)).toBe(false)
    expect(isOnline(null, START)).toBe(false)
  })
})

describe('duel winner', () => {
  it('picks the higher score, then the earlier one, and calls a draw otherwise', () => {
    expect(duelWinner([{ id: 'a', score: 800, at: 5 }, { id: 'b', score: 900, at: 9 }])?.id).toBe('b')
    expect(duelWinner([{ id: 'a', score: 900, at: 5 }, { id: 'b', score: 900, at: 9 }])?.id).toBe('a')
    expect(duelWinner([{ id: 'a', score: 900, at: 5 }, { id: 'b', score: 900, at: 5 }])).toBeNull()
    expect(duelWinner([{ id: 'a', score: 0, at: Infinity }, { id: 'b', score: 0, at: Infinity }])).toBeNull()
    expect(duelWinner([{ id: 'a', score: 300, at: 7 }, { id: 'b', score: 0, at: Infinity }])?.id).toBe('a')
  })
})
