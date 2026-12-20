// Drop curtain: six tonnes leave as a falling curtain, not a bomb.
// Width, drift and break gain all read the ring you threaded.
export function curtainWidthM(tankT, deadCentre) {
  return Math.round(18 + tankT * 9 + (deadCentre ? 14 : 0));
}
export function dropScore(tankT, offsetM, deadCentre) {
  return Math.round(tankT * 320 + (deadCentre ? 450 : 0) - Math.abs(offsetM) * 6);
}
export function driftM(windKt, altFt) {
  return Math.round(windKt * altFt / 420);
}
export function breakGainPct(tankT, ringCentre) {
  return Math.round(tankT * 2.4 * (0.6 + ringCentre));
}
