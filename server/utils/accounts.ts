import { eq } from 'drizzle-orm'
import { checkCredentials, type Credentials } from '#shared/validators/accountValidator'
import { users } from '../database/schema'
import { useDb } from './database'
import { badRequest, readPayload, type RequestEvent, textField } from './payload'

export async function readCredentials(event: RequestEvent): Promise<Credentials> {
  const body = await readPayload(event)
  const credentials = { username: textField(body, 'username').trim().toLowerCase(), password: textField(body, 'password') }
  const problems = checkCredentials(credentials)
  if (problems.length > 0) throw badRequest(problems.join(' '))
  return credentials
}

export function findUser(username: string) {
  return useDb().query.users.findFirst({ where: eq(users.username, username) })
}

export async function startSession(event: RequestEvent, user: { id: number, username: string }) {
  await setUserSession(event, { user: { id: user.id, username: user.username } })
  return { username: user.username }
}
