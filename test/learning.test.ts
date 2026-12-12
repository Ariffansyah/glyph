import { describe, expect, it } from 'vitest'
import { challenges } from '../shared/challenges/catalog'
import { canonical, solvesAll } from '../shared/challenges/verify'
import { findLesson, tracks } from '../shared/course/catalog'
import { automatonPresets } from '../shared/presets/automatonPresets'
import { graphPresets } from '../shared/presets/graphPresets'
import { buildQuiz, scoreQuiz } from '../shared/quiz/buildQuiz'
import { buildTrace, gradeTrace, normalizeAnswer } from '../shared/trace/buildTrace'
import type { Topic } from '../shared/types/topic'
import { checkCredentials } from '../shared/validators/accountValidator'

const topics: readonly Topic[] = tracks.map(track => track.topic)
const seeds = [1, 42, 2026, 99991, 4294967295]

describe('quiz', () => {
  it('builds the same questions from the same seed', () => {
    expect(canonical(buildQuiz('dijkstra', 7))).toBe(canonical(buildQuiz('dijkstra', 7)))
  })

  it('always has a valid answer among distinct choices', () => {
    const questions = topics.flatMap(topic => seeds.flatMap(seed => buildQuiz(topic, seed)))
    for (const question of questions) {
      expect(new Set(question.choices).size).toBe(question.choices.length)
      expect(question.choices[question.answer]).toBeDefined()
    }
  })

  it('offers at least three choices for graph questions and two for dfa', () => {
    const minimum = (topic: Topic) => (topic === 'dfa' ? 2 : 3)
    for (const topic of topics) {
      const sizes = seeds.flatMap(seed => buildQuiz(topic, seed)).map(question => question.choices.length)
      expect(Math.min(...sizes)).toBeGreaterThanOrEqual(minimum(topic))
    }
    expect(buildQuiz('dijkstra', 2026)[1]?.choices.length).toBeGreaterThanOrEqual(3)
  })

  it('scores answers by regenerating the quiz', () => {
    const answers = buildQuiz('bfs', 5).map(question => question.answer)
    expect(scoreQuiz('bfs', 5, answers)).toBe(5)
    expect(scoreQuiz('bfs', 5, answers.map(answer => answer + 10))).toBe(0)
  })
})

describe('challenges', () => {
  it('accepts the reference outputs and rejects a wrong one', () => {
    for (const challenge of challenges) {
      const outputs = challenge.cases(3).map(testCase => testCase.expected)
      expect(solvesAll(challenge, 3, outputs)).toBe(true)
      expect(solvesAll(challenge, 3, [...outputs.slice(1), null])).toBe(false)
    }
  })

  it('compares objects regardless of key order', () => {
    expect(canonical({ b: 1, a: { d: 2, c: 3 } })).toBe(canonical({ a: { c: 3, d: 2 }, b: 1 }))
  })
})

describe('course catalog', () => {
  it('points every demo at an existing preset', () => {
    const presetIds = new Set([...graphPresets, ...automatonPresets].map(preset => preset.id))
    const demos = tracks.flatMap(track => track.lessons.flatMap(lesson => lesson.blocks))
      .flatMap(block => (block.kind === 'demo' ? [block.presetId] : []))
    expect(demos.filter(id => !presetIds.has(id))).toEqual([])
  })

  it('finds lessons by id', () => {
    expect(findLesson('dfa-komponen')?.title).toBe('Lima komponen DFA')
    expect(findLesson('tidak-ada')).toBeUndefined()
  })
})

describe('account validation', () => {
  it('accepts a valid account and explains invalid ones', () => {
    expect(checkCredentials({ username: 'siswa_01', password: 'rahasia123' })).toEqual([])
    expect(checkCredentials({ username: 'A!', password: 'pendek' })).toHaveLength(2)
  })
})

describe('trace lab', () => {
  it('asks something on every graph examination and every dfa move', () => {
    for (const topic of topics) {
      const { model, tasks } = buildTrace(topic, 11)
      expect(tasks.length).toBeGreaterThan(4)
      expect(tasks.every(task => task.step > 0 && task.step < model.steps.length)).toBe(true)
      expect(tasks.filter(task => task.options !== null).every(task => task.options?.includes(task.answer))).toBe(true)
    }
  })

  it('grades first answers and needs 80 percent to pass', () => {
    const trace = buildTrace('dfa', 8)
    const answers = trace.tasks.map(task => task.answer)
    expect(gradeTrace(trace, answers)).toEqual({ mistakes: 0, passed: true })
    expect(gradeTrace(trace, answers.map((answer, index) => (index < 2 ? 'x' : `  ${answer} `)))).toEqual({ mistakes: 2, passed: false })
    expect(normalizeAnswer(' 07 ')).toBe('7')
  })

  it('counts only the steps answered so far', () => {
    const trace = buildTrace('bfs', 3)
    expect(gradeTrace(trace, [trace.tasks[0]?.answer ?? '', 'x']).mistakes).toBe(1)
  })
})
