import { and, asc, count, desc, eq, gt, lt, max, or, sql } from 'drizzle-orm'
import { isSolved, runBattle } from '#shared/battles/evaluate'
import { itemIds, XP } from '#shared/course/catalog'
import type { Battle, BattleBoard, BattleResult, BattleStanding, BattleStats } from '#shared/types/battle'
import { battleScores, users } from '../database/schema'
import { award } from './achievements'
import { useDb } from './database'
import { badRequest } from './payload'

const BOARD_SIZE = 10

export async function submitDesign(userId: number, battle: Battle, source: string) {
  const result = runBattle(battle, source)
  if (source.trim() === '') throw badRequest('Tulis rancanganmu dulu.')
  if (result.errors.length > 0) throw badRequest(result.errors.join(' '))

  await saveBest(userId, battle.id, result, source)
  const gained = isSolved(result.score) ? await award(userId, itemIds.battle(battle), XP.battle) : 0
  return { result, gained }
}

async function saveBest(userId: number, battleId: string, result: BattleResult, source: string): Promise<void> {
  const entry = { score: result.score, matched: result.matched, size: result.size, source, submittedAt: new Date() }
  await useDb()
    .insert(battleScores)
    .values({ userId, battleId, ...entry })
    .onConflictDoUpdate({ target: [battleScores.userId, battleScores.battleId], set: entry, setWhere: sql`excluded.score > ${battleScores.score}` })
}

export async function standingOf(userId: number, battleId: string): Promise<BattleStanding | null> {
  const db = useDb()
  const mine = await db.query.battleScores.findFirst({ where: and(eq(battleScores.userId, userId), eq(battleScores.battleId, battleId)) })
  if (!mine) return null

  const [ahead] = await db
    .select({ total: count() })
    .from(battleScores)
    .where(and(
      eq(battleScores.battleId, battleId),
      or(gt(battleScores.score, mine.score), and(eq(battleScores.score, mine.score), lt(battleScores.submittedAt, mine.submittedAt))),
    ))
  return { rank: (ahead?.total ?? 0) + 1, score: mine.score, matched: mine.matched, size: mine.size, source: mine.source }
}

export async function boardOf(battleId: string, viewerId: number | undefined): Promise<BattleBoard> {
  const db = useDb()
  const [rows, [tally], mine] = await Promise.all([
    db
      .select({ username: users.username, score: battleScores.score, matched: battleScores.matched, size: battleScores.size, source: battleScores.source })
      .from(battleScores)
      .innerJoin(users, eq(users.id, battleScores.userId))
      .where(eq(battleScores.battleId, battleId))
      .orderBy(desc(battleScores.score), asc(battleScores.submittedAt))
      .limit(BOARD_SIZE),
    db.select({ players: count() }).from(battleScores).where(eq(battleScores.battleId, battleId)),
    viewerId === undefined ? null : standingOf(viewerId, battleId),
  ])
  // Solutions stay hidden until the viewer has solved the battle themselves.
  const revealed = mine !== null && isSolved(mine.score)
  const top = rows.map((row, position) => ({ ...row, rank: position + 1, source: revealed ? row.source : null }))
  return { players: tally?.players ?? 0, top, mine }
}

export async function battleStats(viewerId: number | undefined): Promise<Record<string, BattleStats>> {
  const db = useDb()
  const [summaries, mine] = await Promise.all([
    db.select({ battleId: battleScores.battleId, players: count(), top: max(battleScores.score) }).from(battleScores).groupBy(battleScores.battleId),
    viewerId === undefined ? [] : db.select({ battleId: battleScores.battleId, score: battleScores.score }).from(battleScores).where(eq(battleScores.userId, viewerId)),
  ])
  const best = new Map(mine.map(row => [row.battleId, row.score]))
  return Object.fromEntries(summaries.map(row => [row.battleId, { players: row.players, top: row.top, best: best.get(row.battleId) ?? null }]))
}
