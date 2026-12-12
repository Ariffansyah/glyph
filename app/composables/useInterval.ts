import { onBeforeUnmount, onMounted } from 'vue'

// Runs the task once on mount, then every `ms` until the component unmounts.
export function useInterval(task: () => unknown, ms: number): void {
  let timer: ReturnType<typeof setInterval> | undefined
  onMounted(() => {
    void task()
    timer = setInterval(task, ms)
  })
  onBeforeUnmount(() => clearInterval(timer))
}
