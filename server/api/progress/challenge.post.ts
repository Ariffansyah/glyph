import { findChallenge } from '#shared/challenges/catalog'
import { solvesAll } from '#shared/challenges/verify'
import { itemIds, XP } from '#shared/course/catalog'
import { award } from '../../utils/achievements'
import { badRequest, readPayload, seedField, textField } from '../../utils/payload'

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const body = await readPayload(event)
  const challenge = findChallenge(textField(body, 'challengeId'))
  if (!challenge) throw badRequest('Tantangan tidak ditemukan.')

  const outputs = Array.isArray(body.outputs) ? body.outputs : []
  if (!solvesAll(challenge, seedField(body), outputs)) throw badRequest('Jawaban belum lolos semua tes.')

  return { gained: await award(user.id, itemIds.challenge(challenge), XP.challenge) }
})
