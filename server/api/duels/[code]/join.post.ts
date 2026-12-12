import { requireRoom, takeSeat } from '../../../utils/duels'

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const room = await requireRoom(event)
  const seated = room.hostId === user.id || room.guestId === user.id || await takeSeat(room, user.id)
  if (!seated) throw createError({ statusCode: 409, message: 'Room sudah penuh atau pembuatnya sudah pergi.' })
  return { code: room.code }
})
