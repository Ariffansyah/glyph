import { eq, inArray, or } from 'drizzle-orm'
import { achievements, battleScores, duelEntries, duels, users } from '../database/schema'
import { useDb } from '../utils/database'

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const db = useDb()
  const played = or(eq(duels.hostId, user.id), eq(duels.guestId, user.id))
  await db.batch([
    db.delete(achievements).where(eq(achievements.userId, user.id)),
    db.delete(battleScores).where(eq(battleScores.userId, user.id)),
    db.delete(duelEntries).where(inArray(duelEntries.code, db.select({ code: duels.code }).from(duels).where(played))),
    db.delete(duels).where(played),
    db.delete(users).where(eq(users.id, user.id)),
  ])
  await clearUserSession(event)
  return { deleted: true }
})
