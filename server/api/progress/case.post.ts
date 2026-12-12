import { findCase } from '#shared/cases/catalog'
import { gradeCase } from '#shared/cases/grade'
import { itemIds, XP } from '#shared/course/catalog'
import { award } from '../../utils/achievements'
import { badRequest, readPayload, textField } from '../../utils/payload'

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  const body = await readPayload(event)
  const studyCase = findCase(textField(body, 'caseId'))
  if (!studyCase) throw badRequest('Studi kasus tidak ditemukan.')

  const { solved } = gradeCase(studyCase, body.answer)
  return { solved, gained: solved ? await award(user.id, itemIds.case(studyCase), XP.case) : 0 }
})
