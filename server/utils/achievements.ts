import { count, desc, eq, sum } from 'drizzle-orm'
import type { LeaderboardEntry, Progress } from '#shared/types/course'
import { achievements, users } from '../database/schema'
import { useDb } from './database'

export async function award(userId: number, itemId: string, xp: number): Promise<number> {
  const inserted = await useDb()
    .insert(achievements)
    .values({ userId, itemId, xp })
    .onConflictDoNothing()
    .returning({ xp: achievements.xp })
  return inserted.length > 0 ? xp : 0
}

export async function progressOf(userId: number): Promise<Progress> {
  const rows = await useDb()
    .select({ itemId: achievements.itemId, xp: achievements.xp })
    .from(achievements)
    .where(eq(achievements.userId, userId))
  return { items: rows.map(row => row.itemId), xp: rows.reduce((total, row) => total + row.xp, 0) }
}

export function topLearners(limit: number): Promise<LeaderboardEntry[]> {
  const xp = sum(achievements.xp).mapWith(Number)
  return useDb()
    .select({ username: users.username, xp, items: count(achievements.itemId) })
    .from(achievements)
    .innerJoin(users, eq(users.id, achievements.userId))
    .groupBy(users.id)
    .orderBy(desc(xp), users.username)
    .limit(limit)
}
