import { findBattle } from '#shared/battles/catalog'
import { submitDesign } from '../../../utils/battles'
import { duelState, recordEntry, requirePlayer, requireRoom } from '../../../utils/duels'
import { badRequest, readPayload, textField } from '../../../utils/payload'

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const room = await requireRoom(event)
  requirePlayer(room, user.id)
  const battle = findBattle(room.battleId)
  if (!battle || (await duelState(room, user.id)).phase !== 'live') throw badRequest('Duel belum dimulai atau sudah selesai.')

  const source = textField(await readPayload(event), 'source')
  const { result } = await submitDesign(user.id, battle, source)
  await recordEntry(room.code, user.id, result, source)
  return duelState(room, user.id)
})
