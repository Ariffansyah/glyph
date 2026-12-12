import { battles } from '#shared/battles/catalog'
import { studyCases } from '#shared/cases/catalog'
import { challenges } from '#shared/challenges/catalog'
import { tracks } from '#shared/course/catalog'
import type { RequestEvent } from './payload'

const STATIC_PATHS = ['/', '/belajar', '/kasus', '/battle', '/simulator', '/peringkat', '/syarat', '/privasi']

export function siteOrigin(event: RequestEvent): string {
  return useRuntimeConfig(event).public.siteUrl || getRequestURL(event).origin
}

export function sitePaths(): string[] {
  return [
    ...STATIC_PATHS,
    ...tracks.flatMap(track => [...track.lessons.map(lesson => `/belajar/${track.topic}/${lesson.id}`), `/lab/${track.topic}`, `/latihan/${track.topic}`]),
    ...studyCases.map(studyCase => `/kasus/${studyCase.id}`),
    ...challenges.map(challenge => `/tantangan/${challenge.id}`),
    ...battles.map(battle => `/battle/${battle.id}`),
  ]
}

export function escapeXml(text: string): string {
  return text.replace(/[<>&'"]/g, symbol => `&#${symbol.charCodeAt(0)};`)
}
