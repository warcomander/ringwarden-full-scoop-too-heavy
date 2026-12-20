// The ring route: 9 sorties, each threading 4 glowing rendezvous
// rings over Caldera Bay (36 in all) - scoop ring, climb ring, drop ring, home
// ring over the runway threshold. 36 rings, each named for the town
// or water it guards, each with a shrinking gust envelope.
export const SORTIES = 9;
export const RINGS_PER_SORTIE = 4;
export const TOTAL_RINGS = SORTIES * RINGS_PER_SORTIE;
export const RING_KINDS = ['SCOOP', 'CLIMB', 'DROP', 'HOME'];
export const RING_ROUTE = [
  { id: 1, kind: 'SCOOP', name: 'SCOOP RING - HARBOUR LANE', town: 'CALDERA', altFt: 90, radiusM: 46 },
  { id: 2, kind: 'CLIMB', name: 'CLIMB RING - RIDGE GATE', town: 'CALDERA', altFt: 1420, radiusM: 38 },
  { id: 3, kind: 'DROP', name: 'DROP RING - CALDERA ROOFS', town: 'CALDERA', altFt: 640, radiusM: 34 },
  { id: 4, kind: 'HOME', name: 'HOME RING - RWY 27 FINAL', town: 'CALDERA FIELD', altFt: 380, radiusM: 40 },
];
export function ringForSortie(sortie, index) {
  const base = RING_ROUTE[index % RING_ROUTE.length];
  return { ...base, id: (sortie - 1) * RINGS_PER_SORTIE + index + 1 };
}
export function routeStrip() {
  return `${SORTIES} SORTIES x ${RINGS_PER_SORTIE} RINGS = ${TOTAL_RINGS} RINGS`;
}
