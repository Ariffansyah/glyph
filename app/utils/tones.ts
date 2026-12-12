import type { DfaStatus } from '#shared/types/automaton'
import type { StepKind } from '#shared/types/step'

export type NodeTone = 'idle' | 'queued' | 'active' | 'settled' | 'accept' | 'reject'

export type EdgeTone = 'idle' | 'tree' | 'active'

interface NodeStyle {
  readonly shape: string
  readonly ring: string
  readonly text: string
  readonly pop: boolean
}

interface KindStyle {
  readonly label: string
  readonly swatch: string
  readonly cell: string
}

export const nodeTones: Readonly<Record<NodeTone, NodeStyle>> = {
  idle: { shape: 'fill-surface stroke-line-strong', ring: 'stroke-line-strong', text: 'fill-ink', pop: false },
  queued: { shape: 'fill-surface stroke-blush', ring: 'stroke-blush', text: 'fill-blush', pop: false },
  active: { shape: 'fill-pink stroke-pink', ring: 'stroke-canvas', text: 'fill-canvas', pop: true },
  settled: { shape: 'fill-pink/15 stroke-pink', ring: 'stroke-pink', text: 'fill-ink', pop: false },
  accept: { shape: 'fill-ok stroke-ok', ring: 'stroke-canvas', text: 'fill-canvas', pop: true },
  reject: { shape: 'fill-bad stroke-bad', ring: 'stroke-canvas', text: 'fill-canvas', pop: true },
}

export const edgeTones: Readonly<Record<EdgeTone, string>> = {
  idle: 'text-line-strong',
  tree: 'text-blush',
  active: 'text-pink',
}

export const statusTones: Readonly<Record<DfaStatus, NodeTone>> = {
  reading: 'active',
  accepted: 'accept',
  rejected: 'reject',
}

export const stepKinds: Readonly<Record<StepKind, KindStyle>> = {
  init: { label: 'Mulai', swatch: 'bg-ink', cell: 'border-ink bg-ink text-canvas' },
  focus: { label: 'Fokus', swatch: 'bg-pink', cell: 'border-pink bg-pink text-canvas' },
  update: { label: 'Perbarui', swatch: 'bg-blush', cell: 'border-blush bg-blush text-canvas' },
  skip: { label: 'Lewati', swatch: 'bg-line-strong', cell: 'border-line-strong text-mute' },
  done: { label: 'Selesai', swatch: 'bg-ink', cell: 'border-ink bg-ink text-canvas' },
  accept: { label: 'Diterima', swatch: 'bg-ok', cell: 'border-ok bg-ok text-canvas' },
  reject: { label: 'Ditolak', swatch: 'bg-bad', cell: 'border-bad bg-bad text-canvas' },
}
