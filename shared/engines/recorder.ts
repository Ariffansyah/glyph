import type { StepSnapshot } from '../types/step'

export function createRecorder<TFrame>() {
  const steps: StepSnapshot<TFrame>[] = []

  function record(draft: Omit<StepSnapshot<TFrame>, 'id'>): void {
    steps.push(Object.freeze({ id: steps.length + 1, ...draft }))
  }

  return { steps: steps as readonly StepSnapshot<TFrame>[], record }
}
