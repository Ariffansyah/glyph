export type DuelPhase = 'waiting' | 'countdown' | 'live' | 'finished' | 'expired'

export type DuelRole = 'host' | 'guest' | 'spectator'

export interface DuelPlayer {
  readonly username: string
  readonly you: boolean
  readonly online: boolean
  readonly progress: number
  readonly score: number
  readonly matched: number
  readonly size: number
  readonly source: string | null
}

export interface DuelState {
  readonly code: string
  readonly isPublic: boolean
  readonly phase: DuelPhase
  readonly role: DuelRole
  readonly battleId: string | null
  readonly now: number
  readonly startsAt: number | null
  readonly endsAt: number | null
  readonly players: readonly DuelPlayer[]
  readonly winner: string | null
  readonly rematch: string | null
}

export interface DuelLobby {
  readonly waiting: number
}
