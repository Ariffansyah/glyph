import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pushSQLiteSchema } from 'drizzle-kit/api'
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { challenges } from '../shared/challenges/catalog'
import { buildQuiz } from '../shared/quiz/buildQuiz'
import { buildTrace } from '../shared/trace/buildTrace'
import { COUNTDOWN_MS, STALE_MS } from '../shared/duels/rules'
import type { BattleBoard, BattleStats } from '../shared/types/battle'
import type { DuelState } from '../shared/types/duel'
import * as schema from '../server/database/schema'

interface Session {
  user?: { id: number, username: string }
}

interface FakeEvent {
  readonly body: unknown
  readonly session: Session
  readonly params?: Readonly<Record<string, string>>
}

type Handler = (event: FakeEvent) => Promise<unknown>

// Only the Nitro and nuxt-auth-utils globals are faked; handlers, validation, grading and SQLite are real.
const databaseDir = mkdtempSync(join(tmpdir(), 'glyph-api-'))
const databaseUrl = `file:${join(databaseDir, 'test.db')}`

function createError({ statusCode, message }: { statusCode: number, message: string }) {
  return Object.assign(new Error(message), { statusCode })
}

vi.stubGlobal('defineEventHandler', (handler: Handler) => handler)
vi.stubGlobal('createError', createError)
vi.stubGlobal('readBody', async (event: FakeEvent) => event.body)
vi.stubGlobal('getRouterParam', (event: FakeEvent, name: string) => event.params?.[name])
vi.stubGlobal('useRuntimeConfig', () => ({ database: { url: databaseUrl, authToken: '' }, public: { siteUrl: 'https://glyph.test' } }))
vi.stubGlobal('getRequestURL', () => new URL('http://localhost:3000'))
vi.stubGlobal('setHeader', () => undefined)
vi.stubGlobal('hashPassword', async (password: string) => `hashed:${password}`)
vi.stubGlobal('verifyPassword', async (hash: string, password: string) => hash === `hashed:${password}`)
vi.stubGlobal('getUserSession', async (event: FakeEvent) => event.session)
vi.stubGlobal('setUserSession', async (event: FakeEvent, data: Session) => Object.assign(event.session, data))
vi.stubGlobal('clearUserSession', async (event: FakeEvent) => {
  delete event.session.user
})
vi.stubGlobal('requireUserSession', async (event: FakeEvent) => {
  if (!event.session.user) throw createError({ statusCode: 401, message: 'Belum masuk.' })
  return event.session
})

const { useDb } = await import('../server/utils/database')
const { default: register } = await import('../server/api/auth/register.post')
const { default: login } = await import('../server/api/auth/login.post')
const { default: deleteAccount } = await import('../server/api/account.delete')
const { default: leaderboard } = await import('../server/api/leaderboard.get')
const { default: progress } = await import('../server/api/progress/index.get')
const { default: claimLesson } = await import('../server/api/progress/lesson.post')
const { default: claimQuiz } = await import('../server/api/progress/quiz.post')
const { default: claimTrace } = await import('../server/api/progress/trace.post')
const { default: claimChallenge } = await import('../server/api/progress/challenge.post')
const { default: claimCase } = await import('../server/api/progress/case.post')
const { default: listBattles } = await import('../server/api/battles/index.get')
const { default: getBattle } = await import('../server/api/battles/[id].get')
const { default: submitBattle } = await import('../server/api/battles/[id].post')
const { default: duelLobby } = await import('../server/api/duels/index.get')
const { default: openDuel } = await import('../server/api/duels/index.post')
const { default: matchDuel } = await import('../server/api/duels/match.post')
const { default: readDuel } = await import('../server/api/duels/[code]/index.get')
const { default: cancelDuel } = await import('../server/api/duels/[code]/index.delete')
const { default: joinDuel } = await import('../server/api/duels/[code]/join.post')
const { default: syncDuel } = await import('../server/api/duels/[code]/sync.post')
const { default: submitDuel } = await import('../server/api/duels/[code]/submit.post')
const { default: rematchDuel } = await import('../server/api/duels/[code]/rematch.post')
const { default: sitemap } = await import('../server/routes/sitemap.xml')
const { default: robots } = await import('../server/routes/robots.txt')

const PASSWORD = 'rahasia123'

function learner() {
  const session: Session = {}
  return (handler: Handler, body: unknown = {}, params: Readonly<Record<string, string>> = {}) => handler({ body, session, params })
}

async function signedUp(username: string) {
  const call = learner()
  await call(register, { username, password: PASSWORD })
  return call
}

beforeAll(async () => {
  await (await pushSQLiteSchema(schema, useDb())).apply()
})

afterAll(() => rmSync(databaseDir, { recursive: true, force: true }))

describe('auth', () => {
  it('registers, refuses a taken name, and signs in only with the right password', async () => {
    await expect(learner()(register, { username: 'Ana', password: PASSWORD })).resolves.toEqual({ username: 'ana' })
    await expect(learner()(register, { username: 'ana', password: PASSWORD })).rejects.toMatchObject({ statusCode: 409 })
    await expect(learner()(login, { username: 'ana', password: 'salah12345' })).rejects.toMatchObject({ statusCode: 401 })
    await expect(learner()(login, { username: 'ana', password: PASSWORD })).resolves.toEqual({ username: 'ana' })
  })

  it('rejects malformed credentials and bodies', async () => {
    await expect(learner()(register, { username: 'x', password: PASSWORD })).rejects.toMatchObject({ statusCode: 400 })
    await expect(learner()(register, { username: 'budi', password: 'pendek' })).rejects.toMatchObject({ statusCode: 400 })
    await expect(learner()(login, null)).rejects.toMatchObject({ statusCode: 400 })
  })
})

describe('progress claims', () => {
  it('refuses every claim without a session', async () => {
    const guest = learner()
    for (const claim of [claimLesson, claimQuiz, claimTrace, claimChallenge, claimCase]) {
      await expect(guest(claim, {})).rejects.toMatchObject({ statusCode: 401 })
    }
    await expect(guest(progress)).resolves.toEqual({ items: [], xp: 0 })
  })

  it('awards a lesson once', async () => {
    const call = await signedUp('citra')
    await expect(call(claimLesson, { lessonId: 'bfs-lapisan' })).resolves.toEqual({ gained: 10 })
    await expect(call(claimLesson, { lessonId: 'bfs-lapisan' })).resolves.toEqual({ gained: 0 })
    await expect(call(claimLesson, { lessonId: 'tidak-ada' })).rejects.toMatchObject({ statusCode: 400 })
    await expect(call(progress)).resolves.toEqual({ items: ['lesson:bfs-lapisan'], xp: 10 })
  })

  it('regrades the quiz from the seed instead of trusting the browser', async () => {
    const call = await signedUp('dodi')
    const answers = buildQuiz('dijkstra', 77).map(question => question.answer)
    await expect(call(claimQuiz, { topic: 'dijkstra', seed: 77, answers: answers.map(answer => answer + 1) })).resolves.toMatchObject({ gained: 0 })
    await expect(call(claimQuiz, { topic: 'dijkstra', seed: 77, answers })).resolves.toEqual({ score: 5, gained: 30 })
    await expect(call(claimQuiz, { topic: 'dijkstra', seed: 77, answers: answers.slice(1) })).rejects.toMatchObject({ statusCode: 400 })
    await expect(call(claimQuiz, { topic: 'dijkstra', seed: -1, answers })).rejects.toMatchObject({ statusCode: 400 })
    await expect(call(claimQuiz, { topic: 'kruskal', seed: 77, answers })).rejects.toMatchObject({ statusCode: 400 })
  })

  it('regrades the trace lab from the seed', async () => {
    const call = await signedUp('eka')
    const answers = buildTrace('bfs', 9).tasks.map(task => task.answer)
    await expect(call(claimTrace, { topic: 'bfs', seed: 9, answers: answers.map(() => '?') })).resolves.toMatchObject({ gained: 0 })
    await expect(call(claimTrace, { topic: 'bfs', seed: 9, answers })).resolves.toEqual({ mistakes: 0, gained: 40 })
  })

  it('accepts a challenge only when every output matches', async () => {
    const call = await signedUp('fajar')
    const [challenge] = challenges
    const outputs = challenge?.cases(5).map(testCase => testCase.expected) ?? []
    await expect(call(claimChallenge, { challengeId: challenge?.id, seed: 5, outputs: outputs.slice(1) })).rejects.toMatchObject({ statusCode: 400 })
    await expect(call(claimChallenge, { challengeId: challenge?.id, seed: 5, outputs })).resolves.toEqual({ gained: 50 })
  })

  it('awards a study case only for the best answer', async () => {
    const call = await signedUp('gita')
    const slower = ['GDG', 'BBK', 'SPR', 'CMB']
    const fastest = ['GDG', 'BBK', 'SPR', 'DGO', 'CMB']
    await expect(call(claimCase, { caseId: 'kurir-tercepat', answer: slower })).resolves.toEqual({ solved: false, gained: 0 })
    await expect(call(claimCase, { caseId: 'kurir-tercepat', answer: 'GDG' })).resolves.toEqual({ solved: false, gained: 0 })
    await expect(call(claimCase, { caseId: 'kurir-tercepat', answer: fastest })).resolves.toEqual({ solved: true, gained: 40 })
    await expect(call(claimCase, { caseId: 'tidak-ada', answer: fastest })).rejects.toMatchObject({ statusCode: 400 })
  })
})

describe('leaderboard and account', () => {
  it('ranks learners by XP and forgets a deleted account', async () => {
    const call = await signedUp('hana')
    await call(claimLesson, { lessonId: 'bfs-lapisan' })
    await call(claimLesson, { lessonId: 'bfs-antrean' })
    const ranking = await leaderboard({ body: undefined, session: {} }) as { username: string, xp: number }[]
    expect(ranking.find(entry => entry.username === 'hana')).toMatchObject({ xp: 20 })
    expect(ranking.map(entry => entry.xp)).toEqual([...ranking.map(entry => entry.xp)].sort((left, right) => right - left))

    await expect(call(deleteAccount)).resolves.toEqual({ deleted: true })
    await expect(call(progress)).resolves.toEqual({ items: [], xp: 0 })
    await expect(learner()(login, { username: 'hana', password: PASSWORD })).rejects.toMatchObject({ statusCode: 401 })
    const after = await leaderboard({ body: undefined, session: {} }) as { username: string }[]
    expect(after.some(entry => entry.username === 'hana')).toBe(false)
  })
})

describe('battles', () => {
  const ROUTES = 'TRM PSR\nTRM STA\nPSR KMP\nPSR ALN\nSTA RS\nRS TMN'
  const routes = { id: 'trayek-baru' }

  it('needs a session, a known battle, and a valid design', async () => {
    await expect(learner()(submitBattle, { source: ROUTES }, routes)).rejects.toMatchObject({ statusCode: 401 })
    const call = await signedUp('ika')
    await expect(call(submitBattle, { source: ROUTES }, { id: 'tidak-ada' })).rejects.toMatchObject({ statusCode: 404 })
    await expect(call(getBattle, {}, { id: 'tidak-ada' })).rejects.toMatchObject({ statusCode: 404 })
    await expect(call(submitBattle, { source: '  ' }, routes)).rejects.toMatchObject({ statusCode: 400 })
    await expect(call(submitBattle, { source: 'TRM XYZ' }, routes)).rejects.toMatchObject({ statusCode: 400 })
  })

  it('keeps the best score, awards XP once, ranks ties by time, and hides solutions from non-solvers', async () => {
    const joko = await signedUp('joko')
    await expect(joko(submitBattle, { source: 'TRM PSR' }, routes)).resolves.toMatchObject({ score: 114, gained: 0, best: { rank: 1, score: 114 } })
    await expect(joko(submitBattle, { source: `${ROUTES}\nTMN KMP` }, routes)).resolves.toMatchObject({ score: 943, size: 7, gained: 30 })
    await expect(joko(submitBattle, { source: 'TRM PSR' }, routes)).resolves.toMatchObject({ score: 114, best: { score: 943 } })
    await expect(joko(submitBattle, { source: ROUTES }, routes)).resolves.toMatchObject({ score: 1000, gained: 0, best: { score: 1000, source: ROUTES } })

    const kiki = await signedUp('kiki')
    await kiki(submitBattle, { source: 'TRM PSR' }, routes)
    const kikiView = await kiki(getBattle, {}, routes) as BattleBoard
    expect(kikiView).toMatchObject({ players: 2, mine: { rank: 2, score: 114 } })
    expect(kikiView.top.map(entry => [entry.username, entry.score, entry.source])).toEqual([['joko', 1000, null], ['kiki', 114, null]])

    const jokoView = await joko(getBattle, {}, routes) as BattleBoard
    expect(jokoView.top[0]).toMatchObject({ username: 'joko', source: ROUTES })

    await expect(kiki(submitBattle, { source: ROUTES }, routes)).resolves.toMatchObject({ score: 1000, best: { rank: 2 } })
    await expect(kiki(listBattles) as Promise<Record<string, BattleStats>>).resolves.toMatchObject({ 'trayek-baru': { players: 2, top: 1000, best: 1000 } })
    await expect(learner()(listBattles) as Promise<Record<string, BattleStats>>).resolves.toMatchObject({ 'trayek-baru': { best: null } })
    await expect(joko(progress)).resolves.toEqual({ items: ['battle:trayek-baru'], xp: 30 })
  })

  it('drops battle scores with the account', async () => {
    const lina = await signedUp('lina')
    await lina(submitBattle, { source: 'start m\naccept n\nm t n\nn t m' }, { id: 'lampu-tangga' })
    await lina(deleteAccount)
    await expect(learner()(getBattle, {}, { id: 'lampu-tangga' })).resolves.toMatchObject({ players: 0, top: [] })
  })
})

describe('duels', () => {
  const LIGHT = 'start m\naccept n\nm t n\nn t m'
  const room = (code: string) => ({ code })
  const T0 = new Date('2027-01-05T10:00:00Z').getTime()

  function at(offset: number): void {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(T0 + offset)
  }

  async function codeOf(request: Promise<unknown>): Promise<string> {
    return (await request as { code: string }).code
  }

  afterEach(() => {
    vi.useRealTimers()
  })

  it('pairs two players through quick match and keeps the battle secret until the countdown', async () => {
    at(0)
    const mira = await signedUp('mira')
    const nando = await signedUp('nando')
    const code = await codeOf(mira(matchDuel))
    await expect(codeOf(mira(matchDuel))).resolves.toBe(code)
    await expect(learner()(duelLobby)).resolves.toEqual({ waiting: 1 })
    await expect(mira(readDuel, {}, room(code))).resolves.toMatchObject({ phase: 'waiting', role: 'host', battleId: null, players: [{ username: 'mira', you: true }] })

    await expect(codeOf(nando(matchDuel))).resolves.toBe(code)
    const countdown = await nando(readDuel, {}, room(code)) as DuelState
    expect(countdown).toMatchObject({ phase: 'countdown', role: 'guest', startsAt: T0 + COUNTDOWN_MS })
    expect(countdown.battleId).not.toBeNull()
    await expect(nando(submitDuel, { source: 'x' }, room(code))).rejects.toMatchObject({ statusCode: 400 })
    await expect(learner()(duelLobby)).resolves.toEqual({ waiting: 0 })
  })

  it('runs a duel to an early finish at a perfect score and reveals both designs', async () => {
    at(0)
    const host = await signedUp('oki')
    const guest = await signedUp('putri')
    const code = await codeOf(host(openDuel, { battleId: 'lampu-tangga' }))
    await expect(learner()(joinDuel, {}, room(code))).rejects.toMatchObject({ statusCode: 401 })
    await expect(host(joinDuel, {}, room(code))).resolves.toEqual({ code })
    await guest(joinDuel, {}, room(code.toLowerCase()))
    await expect(signedUp('qori').then(late => late(joinDuel, {}, room(code)))).rejects.toMatchObject({ statusCode: 409 })

    at(COUNTDOWN_MS + 1_000)
    await guest(syncDuel, { progress: 55 }, room(code))
    const partial = await host(submitDuel, { source: 'start m\naccept n\nm t n' }, room(code)) as DuelState
    expect(partial).toMatchObject({ phase: 'live', battleId: 'lampu-tangga' })
    expect(partial.players).toMatchObject([
      { username: 'oki', you: true, score: 246, source: 'start m\naccept n\nm t n' },
      { username: 'putri', online: true, progress: 55, score: 0, source: null },
    ])
    await expect(learner()(submitDuel, { source: LIGHT }, room(code))).rejects.toMatchObject({ statusCode: 401 })
    await expect(signedUp('rina').then(stranger => stranger(submitDuel, { source: LIGHT }, room(code)))).rejects.toMatchObject({ statusCode: 403 })

    at(COUNTDOWN_MS + 20_000)
    const won = await guest(submitDuel, { source: LIGHT }, room(code)) as DuelState
    expect(won).toMatchObject({ phase: 'finished', winner: 'putri', endsAt: T0 + COUNTDOWN_MS + 20_000 })
    expect(won.players.map(player => player.source)).toEqual(['start m\naccept n\nm t n', LIGHT])
    await expect(host(submitDuel, { source: LIGHT }, room(code))).rejects.toMatchObject({ statusCode: 400 })
    await expect(learner()(readDuel, {}, room(code))).resolves.toMatchObject({ role: 'spectator', winner: 'putri', rematch: null })
  })

  it('lets the higher score win when time runs out, and links a rematch both players land in', async () => {
    at(0)
    const host = await signedUp('sari')
    const guest = await signedUp('tono')
    const code = await codeOf(host(openDuel, { battleId: 'bit-paritas' }))
    await guest(joinDuel, {}, room(code))
    at(COUNTDOWN_MS + 1_000)
    await host(submitDuel, { source: 'start g\naccept g\ng 0 g\ng 1 j\nj 0 j\nj 1 g\nj 1 g' }, room(code)).catch(() => undefined)
    await host(submitDuel, { source: 'start g\naccept g\ng 0 g\ng 1 j\nj 0 j\nj 1 g\nx 0 x' }, room(code))
    await guest(submitDuel, { source: 'start g\naccept g\ng 0 g' }, room(code))
    await expect(host(rematchDuel, {}, room(code))).rejects.toMatchObject({ statusCode: 400 })

    at(COUNTDOWN_MS + 181_000)
    await expect(guest(readDuel, {}, room(code))).resolves.toMatchObject({ phase: 'finished', winner: 'sari' })
    const next = await codeOf(guest(rematchDuel, {}, room(code)))
    await expect(host(readDuel, {}, room(code))).resolves.toMatchObject({ rematch: next })
    await expect(codeOf(host(rematchDuel, {}, room(code)))).resolves.toBe(next)
    await expect(host(readDuel, {}, room(next))).resolves.toMatchObject({ phase: 'countdown', role: 'guest', players: [{ username: 'tono' }, { username: 'sari' }] })
  })

  it('expires a waiting room whose host left, and only the host can cancel before it starts', async () => {
    at(0)
    const host = await signedUp('umar')
    const code = await codeOf(host(openDuel, {}))
    await expect(host(openDuel, { battleId: 'tidak-ada' })).rejects.toMatchObject({ statusCode: 400 })
    const visitor = await signedUp('vina')
    await expect(visitor(cancelDuel, {}, room(code))).rejects.toMatchObject({ statusCode: 403 })

    at(STALE_MS + 1)
    await expect(visitor(readDuel, {}, room(code))).resolves.toMatchObject({ phase: 'expired' })
    await expect(visitor(joinDuel, {}, room(code))).rejects.toMatchObject({ statusCode: 409 })
    await host(syncDuel, { progress: 0 }, room(code))
    await expect(visitor(readDuel, {}, room(code))).resolves.toMatchObject({ phase: 'waiting' })
    await expect(host(cancelDuel, {}, room(code))).resolves.toEqual({ closed: true })
    await expect(host(readDuel, {}, room(code))).rejects.toMatchObject({ statusCode: 404 })
  })

  it('removes duels with the account that played them', async () => {
    at(0)
    const host = await signedUp('wawan')
    const guest = await signedUp('yuni')
    const code = await codeOf(host(openDuel, {}))
    await guest(joinDuel, {}, room(code))
    await expect(host(cancelDuel, {}, room(code))).rejects.toMatchObject({ statusCode: 400 })
    await guest(deleteAccount)
    await expect(host(readDuel, {}, room(code))).rejects.toMatchObject({ statusCode: 404 })
  })
})

describe('crawling', () => {
  it('lists every public page on the configured domain and nothing private', async () => {
    const xml = await learner()(sitemap) as string
    const locations = [...xml.matchAll(/<loc>(.+?)<\/loc>/g)].map(match => match[1])
    expect(locations).toContain('https://glyph.test/')
    expect(locations).toContain('https://glyph.test/belajar/bfs/bfs-lapisan')
    expect(locations).toContain('https://glyph.test/kasus/kurir-tercepat')
    expect(locations).toContain('https://glyph.test/battle/kelipatan-tiga')
    expect(locations).toContain('https://glyph.test/tantangan/urutan-bfs')
    expect(new Set(locations).size).toBe(locations.length)
    expect(locations.filter(location => /^\/(akun|masuk|duel|api)(\/|$)/.test(new URL(location ?? '').pathname))).toEqual([])
  })

  it('keeps crawlers out of the API and private pages and points them at the sitemap', async () => {
    const text = await learner()(robots) as string
    expect(text).toContain('Disallow: /api/')
    expect(text).toContain('Disallow: /duel/')
    expect(text).toContain('Sitemap: https://glyph.test/sitemap.xml')
  })
})
