export type StepKind = 'init' | 'focus' | 'update' | 'skip' | 'done' | 'accept' | 'reject'

interface Metric {
  readonly label: string
  readonly value: string
}

export interface StepSnapshot<TFrame> {
  readonly id: number
  readonly kind: StepKind
  readonly label: string
  readonly note: string
  readonly metrics: readonly Metric[]
  readonly frame: TFrame
}
