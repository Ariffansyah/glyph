import { findBattle } from '#shared/battles/catalog'
import { openRoom, randomBattleId } from '../../utils/duels'
import { badRequest, readPayload } from '../../utils/payload'

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const { battleId } = await readPayload(event)
  if (battleId === undefined) return { code: await openRoom(user.id, randomBattleId(), false) }
  if (typeof battleId !== 'string' || !findBattle(battleId)) throw badRequest('Battle tidak ditemukan.')
  return { code: await openRoom(user.id, battleId, false) }
})
