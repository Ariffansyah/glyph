import { findBattle } from '#shared/battles/catalog'
import { boardOf } from '../../utils/battles'

export default defineEventHandler(async (event) => {
  const battle = findBattle(getRouterParam(event, 'id') ?? '')
  if (!battle) throw createError({ statusCode: 404, message: 'Battle tidak ditemukan.' })

  const { user } = await getUserSession(event)
  return boardOf(battle.id, user?.id)
})
