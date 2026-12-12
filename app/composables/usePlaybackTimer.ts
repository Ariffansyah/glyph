import { onScopeDispose, readonly, ref, watch, type Ref } from 'vue'

export function usePlaybackTimer(tick: () => void, delay: Readonly<Ref<number>>) {
  const running = ref(false)
  let handle: ReturnType<typeof setInterval> | undefined

  function stop(): void {
    clearInterval(handle)
    handle = undefined
    running.value = false
  }

  function start(): void {
    stop()
    handle = setInterval(tick, delay.value)
    running.value = true
  }

  watch(delay, () => {
    if (running.value) start()
  })
  onScopeDispose(stop)

  return { running: readonly(running), start, stop }
}
