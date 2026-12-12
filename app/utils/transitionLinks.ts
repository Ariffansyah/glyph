import type { DfaTransition } from '#shared/types/automaton'

export interface TransitionLink {
  readonly key: string
  readonly from: string
  readonly to: string
  readonly symbols: readonly string[]
  readonly paired: boolean
}

export function groupTransitions(transitions: readonly DfaTransition[]): TransitionLink[] {
  const groups = new Map<string, Omit<TransitionLink, 'paired'>>()
  for (const { from, symbol, to } of transitions) {
    const key = `${from}>${to}`
    groups.set(key, { key, from, to, symbols: [...(groups.get(key)?.symbols ?? []), symbol] })
  }
  return [...groups.values()].map(link => ({ ...link, paired: link.from !== link.to && groups.has(`${link.to}>${link.from}`) }))
}
