import type { Topic } from '#shared/types/topic'

export interface PixelSprite {
  readonly src: string
  readonly width: number
  readonly height: number
  readonly frames: number
  readonly seconds: number
  readonly loop: boolean
}

const TRACK_FPS = 3

const trackSprite = (topic: Topic, frames: number): PixelSprite => ({
  src: `/pixel/track-${topic}.png`,
  width: 72,
  height: 44,
  frames,
  seconds: frames / TRACK_FPS,
  loop: true,
})

export const trackSprites: Readonly<Record<Topic, PixelSprite>> = {
  bfs: trackSprite('bfs', 9),
  dfs: trackSprite('dfs', 12),
  dijkstra: trackSprite('dijkstra', 6),
  prim: trackSprite('prim', 6),
  dfa: trackSprite('dfa', 7),
}

export const heroSprite: PixelSprite = { src: '/pixel/hero.png', width: 132, height: 48, frames: 15, seconds: 3.75, loop: true }

export const burstSprite: PixelSprite = { src: '/pixel/burst.png', width: 23, height: 23, frames: 6, seconds: 0.5, loop: false }
