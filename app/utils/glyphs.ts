const next = ['#....##', '##...##', '###..##', '####.##', '###..##', '##...##', '#....##']

const mirror = (rows: readonly string[]): string[] => rows.map(row => [...row].reverse().join(''))

export const glyphs = {
  play: ['.#.....', '.##....', '.###...', '.####..', '.###...', '.##....', '.#.....'],
  pause: ['.##.##.', '.##.##.', '.##.##.', '.##.##.', '.##.##.', '.##.##.', '.##.##.'],
  next,
  previous: mirror(next),
  reset: ['..###.#', '.#...##', '#...###', '#......', '#......', '.#...#.', '..###..'],
  caret: ['...#...', '..###..', '.#####.', '#######'],
} satisfies Record<string, readonly string[]>

export type GlyphName = keyof typeof glyphs

export function pixelPath(rows: readonly string[], mark: string): string {
  const run = new RegExp(`${mark.replace(/[\\^$.*+?()[\]{}|]/g, '\\$&')}+`, 'g')
  return rows
    .flatMap((row, y) => [...row.matchAll(run)].map(({ index, 0: cells }) => `M${index} ${y}h${cells.length}v1h-${cells.length}z`))
    .join('')
}

export function viewBoxOf(rows: readonly string[]): string {
  return `0 0 ${rows[0]?.length ?? 0} ${rows.length}`
}
