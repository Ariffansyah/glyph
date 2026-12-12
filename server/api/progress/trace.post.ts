import { itemIds, XP } from '#shared/course/catalog'
import { buildTrace, gradeTrace } from '#shared/trace/buildTrace'
import { award } from '../../utils/achievements'
import { readTopicClaim } from '../../utils/claims'
import { listField } from '../../utils/payload'

export default defineEventHandler(async (event) => {
  const { user, body, track, seed } = await readTopicClaim(event)
  const trace = buildTrace(track.topic, seed)
  const { mistakes, passed } = gradeTrace(trace, listField(body, 'answers', trace.tasks.length).map(String))
  const gained = passed ? await award(user.id, itemIds.trace(track.topic), XP.trace) : 0
  return { mistakes, gained }
})
