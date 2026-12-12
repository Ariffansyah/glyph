import { useState } from '#imports'

interface XpToast {
  readonly id: number
  readonly gained: number
}

const VISIBLE_MS = 2400

export function useXpToast() {
  const toasts = useState<XpToast[]>('xp-toasts', () => [])

  function celebrate(gained: number): void {
    const id = Date.now()
    toasts.value = [...toasts.value, { id, gained }]
    setTimeout(() => {
      toasts.value = toasts.value.filter(toast => toast.id !== id)
    }, VISIBLE_MS)
  }

  return { toasts, celebrate }
}
