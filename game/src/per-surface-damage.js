// Per-surface damage: scoop probes, hull step, flap, engine, tail.
// The worst surface is what the HUD shouts; the rest stays readable.
export const SURFACES = [
  { name: 'SCOOP PROBES', pct: 78 }, { name: 'HULL STEP', pct: 86 },
  { name: 'L FLAP', pct: 91 }, { name: 'ENGINE 1', pct: 88 },
  { name: 'ENGINE 2', pct: 84 }, { name: 'T-TAIL', pct: 93 },
];
export function worstSurface(surfaces) {
  return surfaces.reduce((a, b) => (b.pct < a.pct ? b : a));
}
export function damageStep(surfaces, event) {
  const hit = { ringClip: 'L FLAP', scoop: 'SCOOP PROBES', smoke: 'ENGINE 2', slam: 'HULL STEP' }[event];
  return surfaces.map(s => s.name === hit ? { ...s, pct: Math.max(20, s.pct - 7) } : s);
}
