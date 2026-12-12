import { findLesson, itemIds, XP } from '#shared/course/catalog'
import { award } from '../../utils/achievements'
import { badRequest, readPayload, textField } from '../../utils/payload'

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const lesson = findLesson(textField(await readPayload(event), 'lessonId'))
  if (!lesson) throw badRequest('Pelajaran tidak ditemukan.')

  return { gained: await award(user.id, itemIds.lesson(lesson), XP.lesson) }
})
