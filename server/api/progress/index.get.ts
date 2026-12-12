import { progressOf } from '../../utils/achievements'

export default defineEventHandler(async (event) => {
  const { user } = await getUserSession(event)
  if (!user) return { items: [], xp: 0 }
  return progressOf(user.id)
})
