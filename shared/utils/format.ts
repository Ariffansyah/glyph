export function formatDistance(distance: number): string {
  return Number.isFinite(distance) ? String(distance) : '∞'
}
