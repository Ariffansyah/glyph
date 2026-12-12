export interface Outcome {
  readonly score: number
  readonly total: number
  readonly passed: boolean
  readonly note: string
}

export interface Attempt {
  readonly score: number
  readonly total: number
  readonly passed: boolean
  readonly failNote: string
}

export async function settleOutcome(attempt: Attempt, loggedIn: boolean, submit: () => Promise<{ gained: number }>): Promise<Outcome> {
  const { score, total, passed } = attempt
  if (!loggedIn) return { score, total, passed, note: 'Masuk agar hasil dan XP tersimpan.' }
  const note = await submit()
    .then(({ gained }) => noteFor(attempt, gained))
    .catch(() => 'Hasil gagal disimpan. Periksa koneksi lalu coba lagi.')
  return { score, total, passed, note }
}

function noteFor(attempt: Attempt, gained: number): string {
  if (!attempt.passed) return attempt.failNote
  return gained > 0 ? `Lulus! +${gained} XP` : 'Lulus. XP untuk langkah ini sudah pernah kamu dapat.'
}
