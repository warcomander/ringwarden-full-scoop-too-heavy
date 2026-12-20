// Career: 9 sorties from first light to the last front, each with a
// named town, a ring route and a weather problem of its own.
export const SORTIE_PLAN = [
  ['DAWN SCOOP', 'LOW FERRY', 'calm harbour, learn the rings'],
  ['RIDGE GATE', 'KESTREL ROW', 'ridge lift, gust ring'],
  ['CALDERA ROOFS', 'CALDERA', 'first front, full-or-half call'],
  ['ASHWICK SMOKE', 'ASHWICK', 'smoke over RWY 27'],
  ['MADRONE WALK', 'MADRONE', 'front walks fast, dump or burn'],
  ['PORT SABLE DUSK', 'PORT SABLE', 'wet runway, short stop'],
  ['THREE FRONTS', 'CALDERA', 'every front moving at once'],
  ['SABLE POINT RUN', 'SABLE POINT', 'harbour smoke, seventh town'],
  ['LAST RING HOME', 'SEVEN TOWNS', 'dawn, feats wall, final landing'],
].map(([name, town, problem], i) => ({ n: i + 1, name, town, problem }));
export function sortieFor(ringsDone) {
  return SORTIE_PLAN[Math.min(8, Math.floor(ringsDone / 4))];
}
