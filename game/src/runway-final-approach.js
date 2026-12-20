// Caldera Field: one short runway, 27, 1,240 m of cracked asphalt
// between the harbour and the ridge. Landing heavy is the second
// half of the trap - a full tank needs more runway than exists.
export const AIRPORT = {
  name: 'CALDERA FIELD', runway: 'RWY 27', headingDeg: 270,
  lengthM: 1240, elevationFt: 212, tower: 'CALDERA TOWER 118.7',
};
export function stoppingDistanceM(tankT, touchdownKt, wet) {
  const base = 430 + tankT * 105 + Math.max(0, touchdownKt - 88) * 14;
  return Math.round(wet ? base * 1.18 : base);
}
export function runwayMarginM(tankT, touchdownKt, wet) {
  return AIRPORT.lengthM - stoppingDistanceM(tankT, touchdownKt, wet);
}
export function approachVerdict(tankT, touchdownKt, wet) {
  const margin = runwayMarginM(tankT, touchdownKt, wet);
  if (margin < 0) return 'TOO HEAVY TO STOP - OVERRUN ' + Math.abs(margin) + ' M';
  if (margin < 140) return 'SHORT FIELD - ' + margin + ' M TO THE FENCE';
  return 'RUNWAY CLEAR - ' + margin + ' M SPARE';
}
export function papiLights(glideDeg) {
  // Two red, two white is on glide; more red means low.
  if (glideDeg < 2.4) return ['red', 'red', 'red', 'white'];
  if (glideDeg > 3.6) return ['red', 'white', 'white', 'white'];
  return ['red', 'red', 'white', 'white'];
}
export function finalGateAltFt(distanceM) {
  return Math.round(AIRPORT.elevationFt + distanceM * Math.tan(3 * Math.PI / 180) * 3.281);
}
