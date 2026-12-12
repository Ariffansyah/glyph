import { type Random, shuffle } from '../utils/random'

export function withChoices(random: Random, correct: string, distractors: readonly string[]) {
  const others = shuffle(random, [...new Set(distractors)].filter(choice => choice !== correct)).slice(0, 3)
  const choices = shuffle(random, [correct, ...others])
  return { choices, answer: choices.indexOf(correct) }
}

export function numberDistractors(correct: number): string[] {
  return [correct + 1, correct - 1, correct + 2, correct - 2, correct + 3]
    .filter(value => value >= 0)
    .map(String)
}
