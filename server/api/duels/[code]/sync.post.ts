import { duelState, requireRoom, touchSeat } from '../../../utils/duels'
import { readPayload } from '../../../utils/payload'

export default defineEventHandler(async (event) => {
  const { user } = await getUserSession(event)
  const room = await requireRoom(event)
  if (!user) return duelState(room, undefined)

  // Typing progress is only shown to the opponent; scores always come from graded submissions.
  const { progress } = await readPayload(event)
  const percent = Number.isInteger(progress) ? Math.min(100, Math.max(0, Number(progress))) : 0
  return duelState(await touchSeat(room, user.id, percent), user.id)
})
