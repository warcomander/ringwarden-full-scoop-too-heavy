// 28 feats on the hangar wall, each tied to a ring, runway or town
// moment so the career reads as a logbook, not a checklist skin.
export const FEATS = [
  'FIRST RING THREADED', 'DEAD CENTRE x5', 'GUST RING CLEAN', 'FULL TANK CLIMB',
  'HALF SCOOP SAVES CALDERA', 'DUMP AND LIVE', 'RWY 27 SHORT STOP', 'PAPI PERFECT',
  'NIGHT FINAL', 'DAWN SORTIE', 'SEVEN TOWNS BREATHING', 'ASHWICK HELD',
  'NO HOUSE LOST', 'RING ROUTE 32/32', 'SCOOP AT 92 KT', 'CURTAIN ON ROOFS',
  'TOWER CALLS YOU WARDEN', 'SMOKE RUN', 'RIDGE GRAZE', 'FENCE MARGIN 10 M',
  'THREE FRONTS STALLED', 'KEEPER SMILES', 'LAST RING HOME', 'WARDEN OF THE BAY',
  'RING STREAK x8', 'SEVEN TOWNS BREATHING', 'BOATS CLEAR', 'GRADE S x3',
];
export function featsDone(score) { return Math.min(28, Math.floor(score / 1300)); }
