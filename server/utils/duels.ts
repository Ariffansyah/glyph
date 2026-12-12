import { and, asc, count, eq, gt, inArray, isNull, ne, sql } from 'drizzle-orm'
import { battles, findBattle } from '#shared/battles/catalog'
import { COUNTDOWN_MS, DUEL_MS, type DuelBest, type DuelClock, duelPhase, duelWinner, finishAt, isOnline, STALE_MS } from '#shared/duels/rules'
import type { BattleResult } from '#shared/types/battle'
import type { DuelLobby, DuelPlayer, DuelRole, DuelState } from '#shared/types/duel'
import { pickOne } from '#shared/utils/random'
import { duelEntries, duels, users } from '../database/schema'
import { useDb } from './database'
import type { RequestEvent } from './payload'

type Room = typeof duels.$inferSelect
type Entry = typeof duelEntries.$inferSelect

interface Seat {
  readonly id: number
  readonly seenAt: number | null
  readonly progress: number
}

interface Contender extends DuelBest {
  readonly seat: Seat
  readonly matched: number
  readonly size: number
  readonly source: string | null
}

interface PlayerView {
  readonly viewerId: number | undefined
  readonly now: number
  readonly finished: boolean
}

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const CODE_LENGTH = 5
const MATCH_CANDIDATES = 5

export function randomBattleId(except?: string): string {
  return pickOne(Math.random, battles.filter(battle => battle.id !== except)).id
}

export async function requireRoom(event: RequestEvent): Promise<Room> {
  const room = await findRoom(getRouterParam(event, 'code') ?? '')
  if (!room) throw createError({ statusCode: 404, message: 'Room duel tidak ditemukan.' })
  return room
}

export function requirePlayer(room: Room, userId: number): void {
  if (roleOf(room, userId) === 'spectator') throw createError({ statusCode: 403, message: 'Kamu bukan pemain di duel ini.' })
}

export async function openRoom(hostId: number, battleId: string, isPublic: boolean): Promise<string> {
  const code = Array.from(crypto.getRandomValues(new Uint8Array(CODE_LENGTH)), byte => CODE_ALPHABET[byte % CODE_ALPHABET.length]).join('')
  await useDb().insert(duels).values({ code, battleId, isPublic, hostId, hostSeenAt: new Date() })
  return code
}

// The guarded update makes two people racing for the same seat safe: only one of them gets a row back.
export async function takeSeat(room: Room, guestId: number): Promise<boolean> {
  const battle = findBattle(room.battleId)
  if (!battle) return false
  const now = Date.now()
  const startsAt = now + COUNTDOWN_MS
  const taken = await useDb()
    .update(duels)
    .set({ guestId, guestSeenAt: new Date(now), startsAt: new Date(startsAt), endsAt: new Date(startsAt + DUEL_MS[battle.difficulty]) })
    .where(and(eq(duels.code, room.code), isNull(duels.guestId), ne(duels.hostId, guestId), gt(duels.hostSeenAt, new Date(now - STALE_MS))))
    .returning({ code: duels.code })
  return taken.length > 0
}

export async function quickMatch(userId: number): Promise<string> {
  const open = await useDb()
    .select()
    .from(duels)
    .where(and(eq(duels.isPublic, true), isNull(duels.guestId), gt(duels.hostSeenAt, new Date(Date.now() - STALE_MS))))
    .orderBy(asc(duels.createdAt))
    .limit(MATCH_CANDIDATES)
  for (const room of open.filter(candidate => candidate.hostId !== userId)) {
    if (await takeSeat(room, userId)) return room.code
  }
  return open.find(room => room.hostId === userId)?.code ?? openRoom(userId, randomBattleId(), true)
}

export async function touchSeat(room: Room, userId: number, progress: number): Promise<Room> {
  const role = roleOf(room, userId)
  if (role === 'spectator') return room
  const seat = role === 'host' ? { hostSeenAt: new Date(), hostProgress: progress } : { guestSeenAt: new Date(), guestProgress: progress }
  const [updated] = await useDb().update(duels).set(seat).where(eq(duels.code, room.code)).returning()
  return updated ?? room
}

export async function recordEntry(code: string, userId: number, result: BattleResult, source: string): Promise<void> {
  const entry = { score: result.score, matched: result.matched, size: result.size, source, submittedAt: new Date() }
  await useDb()
    .insert(duelEntries)
    .values({ code, userId, ...entry })
    .onConflictDoUpdate({ target: [duelEntries.code, duelEntries.userId], set: entry, setWhere: sql`excluded.score > ${duelEntries.score}` })
}

export async function rematchOf(room: Room, userId: number): Promise<string> {
  if (room.rematch) {
    const next = await findRoom(room.rematch)
    if (next && next.hostId !== userId) await takeSeat(next, userId)
    return room.rematch
  }

  const code = await openRoom(userId, randomBattleId(room.battleId), false)
  const linked = await useDb().update(duels).set({ rematch: code }).where(and(eq(duels.code, room.code), isNull(duels.rematch))).returning({ code: duels.code })
  if (linked.length > 0) return code

  // The opponent asked for a rematch at the same moment: drop ours and join theirs.
  await useDb().delete(duels).where(eq(duels.code, code))
  const current = await findRoom(room.code)
  return current ? rematchOf(current, userId) : code
}

export async function closeRoom(room: Room): Promise<boolean> {
  const closed = await useDb().delete(duels).where(and(eq(duels.code, room.code), isNull(duels.guestId))).returning({ code: duels.code })
  return closed.length > 0
}

export async function duelLobby(): Promise<DuelLobby> {
  const [row] = await useDb()
    .select({ waiting: count() })
    .from(duels)
    .where(and(eq(duels.isPublic, true), isNull(duels.guestId), gt(duels.hostSeenAt, new Date(Date.now() - STALE_MS))))
  return { waiting: row?.waiting ?? 0 }
}

export async function duelState(room: Room, viewerId: number | undefined): Promise<DuelState> {
  const seats = seatsOf(room)
  const [entries, names] = await Promise.all([
    useDb().select().from(duelEntries).where(eq(duelEntries.code, room.code)),
    usernames(seats.map(seat => seat.id)),
  ])
  const now = Date.now()
  const contenders = seats.map(seat => contenderOf(seat, entries))
  const clock = clockOf(room)
  const phase = duelPhase(clock, contenders, now)
  const role = roleOf(room, viewerId)
  const winner = phase === 'finished' ? duelWinner(contenders) : null
  const view = { viewerId, now, finished: phase === 'finished' }

  return {
    code: room.code,
    isPublic: room.isPublic,
    phase,
    role,
    battleId: clock.startsAt === null ? null : room.battleId,
    now,
    startsAt: clock.startsAt,
    endsAt: clock.endsAt === null ? null : finishAt(clock.endsAt, contenders),
    players: contenders.map(contender => playerView(contender, names.get(contender.seat.id) ?? '', view)),
    winner: winner && (names.get(winner.seat.id) ?? null),
    rematch: role === 'spectator' ? null : room.rematch,
  }
}

function seatsOf(room: Room): Seat[] {
  const host = { id: room.hostId, seenAt: room.hostSeenAt.getTime(), progress: room.hostProgress }
  if (room.guestId === null) return [host]
  return [host, { id: room.guestId, seenAt: room.guestSeenAt?.getTime() ?? null, progress: room.guestProgress }]
}

function clockOf(room: Room): DuelClock {
  return { hostSeenAt: room.hostSeenAt.getTime(), startsAt: room.startsAt?.getTime() ?? null, endsAt: room.endsAt?.getTime() ?? null }
}

function contenderOf(seat: Seat, entries: readonly Entry[]): Contender {
  const entry = entries.find(item => item.userId === seat.id)
  if (!entry) return { seat, score: 0, at: Infinity, matched: 0, size: 0, source: null }
  return { seat, score: entry.score, at: entry.submittedAt.getTime(), matched: entry.matched, size: entry.size, source: entry.source }
}

function playerView({ seat, score, matched, size, source }: Contender, username: string, view: PlayerView): DuelPlayer {
  const mine = seat.id === view.viewerId
  return {
    username,
    you: mine,
    online: isOnline(seat.seenAt, view.now),
    progress: seat.progress,
    score,
    matched,
    size,
    source: view.finished || mine ? source : null,
  }
}

async function usernames(ids: readonly number[]): Promise<Map<number, string>> {
  const accounts = await useDb().select({ id: users.id, username: users.username }).from(users).where(inArray(users.id, [...ids]))
  return new Map(accounts.map(account => [account.id, account.username]))
}

function findRoom(code: string): Promise<Room | undefined> {
  return useDb().query.duels.findFirst({ where: eq(duels.code, code.toUpperCase()) })
}

function roleOf(room: Room, userId: number | undefined): DuelRole {
  if (userId === room.hostId) return 'host'
  return userId !== undefined && userId === room.guestId ? 'guest' : 'spectator'
}
