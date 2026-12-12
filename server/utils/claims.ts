import { findTrack } from '#shared/course/catalog'
import { badRequest, readPayload, type RequestEvent, seedField, textField } from './payload'

export async function readTopicClaim(event: RequestEvent) {
  const { user } = await requireUserSession(event)
  const body = await readPayload(event)
  const track = findTrack(textField(body, 'topic'))
  if (!track) throw badRequest('Topik tidak ditemukan.')
  return { user, body, track, seed: seedField(body) }
}
