import { ref } from 'vue'

export type CaseOutput =
  | { readonly ok: true, readonly value: unknown }
  | { readonly ok: false, readonly error: string }

type RunOutcome =
  | { readonly kind: 'done', readonly outputs: readonly CaseOutput[] }
  | { readonly kind: 'failed', readonly message: string }

const TIME_LIMIT_MS = 2000

export function useCodeRunner() {
  const running = ref(false)

  async function execute(code: string, entry: string, inputs: readonly (readonly unknown[])[]): Promise<RunOutcome> {
    running.value = true
    const worker = new Worker(new URL('../workers/codeRunner.ts', import.meta.url), { type: 'module' })
    try {
      return await settle(worker, { code, entry, inputs })
    }
    finally {
      worker.terminate()
      running.value = false
    }
  }

  return { running, execute }
}

function settle(worker: Worker, request: unknown): Promise<RunOutcome> {
  return new Promise((resolve) => {
    const finish = (outcome: RunOutcome) => {
      clearTimeout(timer)
      resolve(outcome)
    }
    const timer = setTimeout(() => finish({ kind: 'failed', message: 'Kode berjalan lebih dari 2 detik. Periksa perulangan yang tidak pernah berhenti.' }), TIME_LIMIT_MS)
    worker.addEventListener('message', (event: MessageEvent<CaseOutput[]>) => finish({ kind: 'done', outputs: event.data }))
    worker.addEventListener('error', () => finish({ kind: 'failed', message: 'Kode tidak bisa dijalankan. Periksa penulisan fungsinya.' }))
    worker.postMessage(request)
  })
}
