// The inversion: every full scoop that saves a town makes the boat
// too heavy to climb through the next ring AND too heavy to stop on
// Caldera Field's short runway. Full, half, or dump at the ring.
export const TANK_MAX_T = 6.0;
export const RIDGE_FT = 1840;
export function climbMarginFt(tankT, throttle) {
  return Math.round((throttle - 0.52) * 1450 - tankT * 118 + 151);
}
export function ringClimbOk(tankT, throttle) {
  return climbMarginFt(tankT, throttle) >= 0;
}
export function stallKt(tankT) {
  return Math.round(64 + tankT * 4.6);
}
export function weightVerdict(tankT, throttle) {
  const margin = climbMarginFt(tankT, throttle);
  if (margin < 0) return 'TOO HEAVY FOR THE RING - MARGIN ' + margin + ' FT';
  if (margin < 120) return 'RING MARGIN THIN +' + margin + ' FT';
  return 'CLIMB CLEAR +' + margin + ' FT';
}
export function scoopRateTPerSec(speedKt) {
  if (speedKt < 84 || speedKt > 104) return 0;
  return 1.35;
}
export function fillStep(tankT, speedKt, seconds) {
  return Math.min(TANK_MAX_T, tankT + scoopRateTPerSec(speedKt) * seconds);
}
