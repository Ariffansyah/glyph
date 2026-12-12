import { findBattle } from '#shared/battles/catalog'
import type { BattleSubmission } from '#shared/types/battle'
import { standingOf, submitDesign } from '../../utils/battles'
import { readPayload, textField } from '../../utils/payload'

export default defineEventHandler(async (event): Promise<BattleSubmission> => {
  const { user } = await requireUserSession(event)
  const battle = findBattle(getRouterParam(event, 'id') ?? '')
  if (!battle) throw createError({ statusCode: 404, message: 'Battle tidak ditemukan.' })

  const { result, gained } = await submitDesign(user.id, battle, textField(await readPayload(event), 'source'))
  const { score, matched, total, size } = result
  return { score, matched, total, size, best: await standingOf(user.id, battle.id), gained }
})
