import { duelState, rematchOf, requirePlayer, requireRoom } from '../../../utils/duels'
import { badRequest } from '../../../utils/payload'

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const room = await requireRoom(event)
  requirePlayer(room, user.id)
  if ((await duelState(room, user.id)).phase !== 'finished') throw badRequest('Tantang ulang baru bisa setelah duel selesai.')

  return { code: await rematchOf(room, user.id) }
})
