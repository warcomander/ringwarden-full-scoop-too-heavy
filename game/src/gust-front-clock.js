// Gust and front clocks: gusts pulse on a rhythm the keeper calls,
// fire fronts walk whether you are ready or not.
export function gustAt(second, baseKt) {
  return Math.round(baseKt + Math.sin(second * 0.7) * 6 + Math.sin(second * 1.9) * 3);
}
export function frontEtaAfter(etaMin, held, minutes) {
  return Math.max(0, etaMin - (held ? minutes * 0.4 : minutes));
}
export function ringSqueeze(gustKt) {
  return Math.max(0.82, 1 - Math.max(0, gustKt - 24) * 0.008);
}
