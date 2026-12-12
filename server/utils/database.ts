import { createClient } from '@libsql/client'
import { drizzle } from 'drizzle-orm/libsql'
import * as schema from '../database/schema'

let database: ReturnType<typeof connect> | undefined

export function useDb() {
  database ??= connect()
  return database
}

function connect() {
  const { url, authToken } = useRuntimeConfig().database
  return drizzle(createClient({ url, authToken: authToken || undefined }), { schema })
}
