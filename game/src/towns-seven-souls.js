// Seven named towns under three fire fronts. The ledger counts souls,
// not points: every drop moves a town's saved bar, every front that
// arrives takes houses whether the ring was threaded or not.
export const TOWNS = [
  { name: 'CALDERA', souls: 3670, houses: 1180, breakPct: 62, etaMin: 4 },
  { name: 'MADRONE', souls: 2860, houses: 790, breakPct: 48, etaMin: 7 },
  { name: 'PORT SABLE', souls: 1940, houses: 540, breakPct: 71, etaMin: 11 },
  { name: 'KESTREL ROW', souls: 1325, houses: 365, breakPct: 39, etaMin: 9 },
  { name: 'LOW FERRY', souls: 860, houses: 240, breakPct: 55, etaMin: 14 },
  { name: 'ASHWICK', souls: 620, houses: 175, breakPct: 31, etaMin: 6 },
  { name: 'SABLE POINT', souls: 540, houses: 150, breakPct: 44, etaMin: 12 },
];
export const TOTAL_SOULS = TOWNS.reduce((sum, t) => sum + t.souls, 0);
export const FRONTS = [
  { name: 'MADRONE FRONT', town: 'CALDERA', etaMin: 4, windKt: 31 },
  { name: 'ASHWICK FRONT', town: 'ASHWICK', etaMin: 6, windKt: 24 },
  { name: 'KESTREL FRONT', town: 'KESTREL ROW', etaMin: 9, windKt: 19 },
];
export function newLedger() {
  return TOWNS.map(t => ({ ...t, drops: 0, savedPct: t.breakPct }));
}
export function applyDrop(ledger, townName, tankT, ringCentre) {
  const town = ledger.find(t => t.name === townName);
  if (!town) return null;
  const gain = Math.round(tankT * 2.4 * (0.6 + ringCentre));
  town.savedPct = Math.min(100, town.savedPct + gain);
  town.drops += 1;
  return town;
}
export function soulsSafe(ledger) {
  return Math.round(ledger.reduce((sum, t) => sum + t.souls * t.savedPct / 100, 0));
}
export function advanceFronts(fronts, minutes, held) {
  return fronts.map((f, i) => ({ ...f, etaMin: Math.max(0, f.etaMin - (held[i] ? minutes * 0.4 : minutes)) }));
}
