interface Point {
  readonly x: number
  readonly y: number
}

interface PlacedPoint extends Point {
  readonly id: string
}

export interface EdgeGeometry {
  readonly path: string
  readonly label: Point
  readonly arrow: string
}

const STAGE_SIZE = { width: 440, height: 400 } as const
export const STAGE_VIEWBOX = `0 0 ${STAGE_SIZE.width} ${STAGE_SIZE.height}`
export const GRAPH_BOX = { x: 50, y: 30, width: 340, height: 350 } as const
export const NODE_HALF = 20

const CENTER: Point = { x: 220, y: 200 }
const RING_RADIUS = 140
const ARROW_LENGTH = 10
const LOOP_REACH = 46
const LOOP_SPREAD = 0.55
const LABEL_AT = 0.42

const add = (a: Point, b: Point): Point => ({ x: a.x + b.x, y: a.y + b.y })
const subtract = (a: Point, b: Point): Point => ({ x: a.x - b.x, y: a.y - b.y })
const scale = (a: Point, factor: number): Point => ({ x: a.x * factor, y: a.y * factor })
const perpendicular = (a: Point): Point => ({ x: -a.y, y: a.x })
const unit = (a: Point): Point => scale(a, 1 / (Math.hypot(a.x, a.y) || 1))
const rotate = (a: Point, angle: number): Point => ({
  x: a.x * Math.cos(angle) - a.y * Math.sin(angle),
  y: a.x * Math.sin(angle) + a.y * Math.cos(angle),
})
const format = (a: Point): string => `${a.x.toFixed(1)} ${a.y.toFixed(1)}`

export function circleLayout(ids: readonly string[]) {
  const radius = ids.length > 1 ? RING_RADIUS : 0
  const points: PlacedPoint[] = ids.map((id, index) => {
    const angle = Math.PI + (2 * Math.PI * index) / ids.length
    return { id, x: Math.round(CENTER.x + radius * Math.cos(angle)), y: Math.round(CENTER.y + radius * Math.sin(angle)) }
  })
  const at = (id: string): Point => points.find(point => point.id === id) ?? CENTER
  return { points, at }
}

export function linkGeometry(from: Point, to: Point, bend = 0): EdgeGeometry {
  const middle = scale(add(from, to), 0.5)
  const control = add(middle, scale(perpendicular(unit(subtract(to, from))), bend))
  const start = add(from, scale(unit(subtract(control, from)), NODE_HALF))
  const end = add(to, scale(unit(subtract(control, to)), NODE_HALF + 2))
  return {
    path: `M${format(start)}Q${format(control)} ${format(end)}`,
    label: labelPoint(start, control, end),
    arrow: arrowHead(end, unit(subtract(end, control))),
  }
}

export function loopGeometry(at: Point, tilt = 0): EdgeGeometry {
  const outward = rotate(at.x === CENTER.x && at.y === CENTER.y ? { x: 0, y: -1 } : unit(subtract(at, CENTER)), tilt)
  const rim = (angle: number, reach: number): Point => add(at, scale(rotate(outward, angle), reach))
  const start = rim(-LOOP_SPREAD, NODE_HALF)
  const end = rim(LOOP_SPREAD, NODE_HALF + 2)
  const first = rim(-0.7, NODE_HALF + LOOP_REACH)
  const second = rim(0.7, NODE_HALF + LOOP_REACH)
  return {
    path: `M${format(start)}C${format(first)} ${format(second)} ${format(end)}`,
    label: scale(add(add(start, end), scale(add(first, second), 3)), 0.125),
    arrow: arrowHead(end, unit(subtract(end, second))),
  }
}

export function octagon(half: number, cut: number): string {
  const inner = half - cut
  const corners: readonly Point[] = [
    { x: -inner, y: -half }, { x: inner, y: -half }, { x: half, y: -inner }, { x: half, y: inner },
    { x: inner, y: half }, { x: -inner, y: half }, { x: -half, y: inner }, { x: -half, y: -inner },
  ]
  return corners.map(format).join(' ')
}

function labelPoint(start: Point, control: Point, end: Point): Point {
  const rest = 1 - LABEL_AT
  return add(add(scale(start, rest * rest), scale(control, 2 * rest * LABEL_AT)), scale(end, LABEL_AT * LABEL_AT))
}

function arrowHead(tip: Point, direction: Point): string {
  const base = subtract(tip, scale(direction, ARROW_LENGTH))
  const side = scale(perpendicular(direction), 5)
  return [tip, add(base, side), subtract(base, side)].map(format).join(' ')
}
