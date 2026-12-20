// Smoke visibility: fronts blind the ring labels first, then the
// runway. Smoke filters and dawn lamps are refits, not decoration.
export function visibilityM(smokePct, dawn) {
  return Math.round((dawn ? 5200 : 8000) * (1 - smokePct / 130));
}
export function ringLabelVisible(distanceM, smokePct, dawn) {
  return distanceM < visibilityM(smokePct, dawn);
}
