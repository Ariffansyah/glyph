import { ref } from 'vue'
import { canonical, sameValue } from '#shared/challenges/verify'
import type { Challenge, ChallengeCase } from '#shared/types/course'
import { randomSeed } from '#shared/utils/random'
import { type CaseOutput, useCodeRunner } from './useCodeRunner'
import { useProgress } from './useProgress'

const MISSING_OUTPUT: CaseOutput = { ok: false, error: 'Tidak ada hasil.' }

export interface CaseResult {
  readonly number: number
  readonly passed: boolean
  readonly input: string
  readonly expected: string
  readonly actual: string
}

export function useChallengeRun(challenge: Challenge) {
  const { running, execute } = useCodeRunner()
  const { loggedIn, claim } = useProgress()
  const results = ref<CaseResult[]>([])
  const summary = ref('')

  async function run(code: string): Promise<void> {
    const seed = randomSeed()
    const cases = challenge.cases(seed)
    const outcome = await execute(code, challenge.entry, cases.map(testCase => testCase.args))
    if (outcome.kind === 'failed') {
      results.value = []
      summary.value = outcome.message
      return
    }
    results.value = cases.map((testCase, position) => resultOf(testCase, outcome.outputs[position] ?? MISSING_OUTPUT, position))
    summary.value = await summarize(seed, outcome.outputs.map(output => (output.ok ? output.value : null)))
  }

  async function summarize(seed: number, outputs: readonly unknown[]): Promise<string> {
    const passed = results.value.filter(result => result.passed).length
    if (passed < results.value.length) return `${passed} dari ${results.value.length} tes lolos. Periksa tes yang gagal di bawah.`
    if (!loggedIn.value) return 'Semua tes lolos. Masuk agar XP tantangan ini tersimpan.'
    return claim<{ gained: number }>('/api/progress/challenge', { challengeId: challenge.id, seed, outputs })
      .then(({ gained }) => (gained > 0 ? `Semua tes lolos! +${gained} XP` : 'Semua tes lolos. XP tantangan ini sudah tercatat.'))
      .catch(() => 'Semua tes lolos, tetapi XP gagal disimpan. Coba jalankan lagi.')
  }

  return { running, results, summary, run }
}

function resultOf(testCase: ChallengeCase, output: CaseOutput, position: number): CaseResult {
  return {
    number: position + 1,
    passed: output.ok && sameValue(testCase.expected, output.value),
    input: testCase.args.map(arg => canonical(arg)).join(', '),
    expected: canonical(testCase.expected),
    actual: output.ok ? canonical(output.value) : output.error,
  }
}
