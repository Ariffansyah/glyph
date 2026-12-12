import { findUser, readCredentials, startSession } from '../../utils/accounts'

export default defineEventHandler(async (event) => {
  const { username, password } = await readCredentials(event)
  const user = await findUser(username)
  const valid = user !== undefined && await verifyPassword(user.passwordHash, password)
  if (!user || !valid) throw createError({ statusCode: 401, message: 'Nama pengguna atau kata sandi salah.' })

  return startSession(event, user)
})
