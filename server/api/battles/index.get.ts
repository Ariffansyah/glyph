import { battleStats } from '../../utils/battles'

export default defineEventHandler(async (event) => {
  const { user } = await getUserSession(event)
  return battleStats(user?.id)
})
