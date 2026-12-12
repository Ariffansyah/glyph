import type { CaseOutput } from '../composables/useCodeRunner'

type Solver = (...args: unknown[]) => unknown

interface RunRequest {
  readonly code: string
  readonly entry: string
  readonly inputs: readonly (readonly unknown[])[]
}

addEventListener('message', (event: MessageEvent<RunRequest>) => {
  postMessage(runAll(event.data))
})

function runAll({ code, entry, inputs }: RunRequest): CaseOutput[] {
  const solver = compile(code, entry)
  if (typeof solver === 'string') return inputs.map(() => ({ ok: false, error: solver }))
  return inputs.map(args => runCase(solver, args))
}

function compile(code: string, entry: string): Solver | string {
  try {
    const found: unknown = new Function(`${code}\nreturn typeof ${entry} === 'function' ? ${entry} : null`)()
    return typeof found === 'function' ? (found as Solver) : `Fungsi ${entry} tidak ditemukan.`
  }
  catch (error) {
    return describe(error)
  }
}

function runCase(solver: Solver, args: readonly unknown[]): CaseOutput {
  try {
    return { ok: true, value: structuredClone(solver(...args)) }
  }
  catch (error) {
    return { ok: false, error: describe(error) }
  }
}

function describe(error: unknown): string {
  return error instanceof Error ? `${error.name}: ${error.message}` : String(error)
}
