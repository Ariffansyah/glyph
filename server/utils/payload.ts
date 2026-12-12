
type Body = Readonly<Record<string, unknown>>

export type RequestEvent = InstanceType<typeof H3Event>

export function badRequest(message: string) {
  return createError({ statusCode: 400, message })
}

export async function readPayload(event: RequestEvent): Promise<Body> {
  const body: unknown = await readBody(event)
  if (typeof body !== 'object' || body === null) throw badRequest('Format permintaan tidak valid.')
  return body as Body
}

export function textField(body: Body, key: string): string {
  const value = body[key]
  if (typeof value !== 'string') throw badRequest(`Kolom ${key} wajib berupa teks.`)
  return value
}

export function seedField(body: Body): number {
  const value = body.seed
  if (!Number.isInteger(value) || Number(value) < 0 || Number(value) > 0xffffffff) throw badRequest('Seed tidak valid.')
  return Number(value)
}

export function listField(body: Body, key: string, length: number): unknown[] {
  const value = body[key]
  if (!Array.isArray(value) || value.length !== length) throw badRequest(`Kolom ${key} wajib berisi ${length} jawaban.`)
  return value
}
