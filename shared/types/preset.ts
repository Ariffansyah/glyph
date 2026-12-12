export interface Preset {
  readonly id: string
  readonly name: string
  readonly source: string
}

export interface AutomatonPreset extends Preset {
  readonly word: string
}
