import { quickMatch } from '../../utils/duels'

export default defineEventHandler(async (event) => {
  const { user } = await requireUserSession(event)
  return { code: await quickMatch(user.id) }
})
