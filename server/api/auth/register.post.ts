import { users } from '../../database/schema'
import { findUser, readCredentials, startSession } from '../../utils/accounts'
import { useDb } from '../../utils/database'

export default defineEventHandler(async (event) => {
  const { username, password } = await readCredentials(event)
  if (await findUser(username)) throw createError({ statusCode: 409, message: 'Nama pengguna sudah dipakai.' })

  const [user] = await useDb()
    .insert(users)
    .values({ username, passwordHash: await hashPassword(password) })
    .returning({ id: users.id, username: users.username })
  if (!user) throw createError({ statusCode: 500, message: 'Akun gagal dibuat.' })

  return startSession(event, user)
})
