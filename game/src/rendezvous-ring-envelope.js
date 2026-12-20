// Ring envelope physics: a ring is an envelope, not a decoration.
// Threading it clean needs the boat centred, wings near the ring's
// bank window, and speed inside the envelope; gusts shrink the
// radius, and a heavy tank widens the turn so the envelope bites.
export function gustRadiusM(ring, gustKt) {
  return Math.max(14, ring.radiusM - Math.max(0, gustKt - 12) * 1.15);
}
export function threadVerdict(ring, offsetM, bankDeg, speedKt, gustKt) {
  const radius = gustRadiusM(ring, gustKt);
  if (Math.abs(offsetM) > radius) return { clean: false, label: 'RING MISSED - OFFSET ' + Math.round(offsetM) + ' M' };
  if (Math.abs(bankDeg) > 38) return { clean: false, label: 'RING CLIPPED - BANK ' + Math.round(bankDeg) + ' DEG' };
  if (speedKt < 78) return { clean: false, label: 'TOO SLOW FOR THE RING - ' + Math.round(speedKt) + ' KT' };
  if (speedKt > 148) return { clean: false, label: 'TOO HOT FOR THE RING - ' + Math.round(speedKt) + ' KT' };
  const centre = 1 - Math.abs(offsetM) / radius;
  return { clean: true, label: centre > 0.8 ? 'RING DEAD CENTRE' : 'RING THREADED', centre };
}
export function threadScore(verdict, tankT) {
  if (!verdict.clean) return 0;
  return Math.round(300 + verdict.centre * 500 + tankT * 40);
}
export function ringCountdownSec(distanceM, speedKt) {
  return Math.max(0, distanceM / Math.max(20, speedKt * 0.514));
}
