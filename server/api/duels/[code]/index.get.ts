import { duelState, requireRoom } from '../../../utils/duels'

export default defineEventHandler(async (event) => {
  const { user } = await getUserSession(event)
  return duelState(await requireRoom(event), user?.id)
})
