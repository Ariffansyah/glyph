import { closeRoom, requireRoom } from '../../../utils/duels'
import { badRequest } from '../../../utils/payload'

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const room = await requireRoom(event)
  if (room.hostId !== user.id) throw createError({ statusCode: 403, message: 'Hanya pembuat room yang bisa membatalkannya.' })
  if (!await closeRoom(room)) throw badRequest('Duel sudah dimulai, jadi room tidak bisa dibatalkan.')
  return { closed: true }
})
