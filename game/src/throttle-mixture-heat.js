// Throttle, mixture and cylinder heat: full throttle climbs the ring
// but cooks the radials; lean mixture saves fuel and loses power.
export function engineHeat(throttle, mixture, seconds, heat) {
  const target = 38 + throttle * 58 - (mixture - 0.5) * 16;
  return heat + (target - heat) * Math.min(1, seconds * 0.08);
}
export function powerFactor(throttle, heat) {
  return throttle * (heat > 92 ? 0.82 : 1);
}
export function fuelBurnPerMin(throttle, mixture) {
  return Math.round(4 + throttle * 11 * (0.7 + mixture * 0.6));
}
