import { ref } from 'vue'

const FALLBACK_MESSAGE = 'Terjadi kesalahan. Periksa koneksi lalu coba lagi.'

export function useAction() {
  const pending = ref(false)
  const failed = ref(false)
  const message = ref('')

  async function run(task: () => Promise<string>): Promise<void> {
    pending.value = true
    try {
      message.value = await task()
      failed.value = false
    }
    catch (error) {
      message.value = messageOf(error)
      failed.value = true
    }
    finally {
      pending.value = false
    }
  }

  return { pending, failed, message, run }
}

function messageOf(error: unknown): string {
  const data = (error as { data?: { message?: unknown } } | null)?.data
  if (typeof data?.message === 'string') return data.message
  return error instanceof Error ? error.message : FALLBACK_MESSAGE
}
