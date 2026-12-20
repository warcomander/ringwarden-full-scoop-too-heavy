// Crosswind on final: RWY 27 points at the ridge, the sea breeze
// does not. Crab angle, drift and the fence all read the same wind.
export function crabDeg(windKt, windFromDeg, speedKt) {
  const cross = windKt * Math.sin((windFromDeg - 270) * Math.PI / 180);
  return Math.round(Math.asin(Math.max(-0.6, Math.min(0.6, cross / Math.max(50, speedKt)))) * 180 / Math.PI);
}
export function driftRateMPerSec(windKt, windFromDeg) {
  return Math.round(windKt * 0.514 * Math.sin((windFromDeg - 270) * Math.PI / 180) * 10) / 10;
}
