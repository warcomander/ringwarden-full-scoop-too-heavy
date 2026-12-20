// Forecast board: wind, gust and fire arrival per town, so the call
// at the ring is made with the next hour already priced in.
export const FORECAST = [
  { town: 'CALDERA', windKt: 31, gustKt: 38, fireEtaMin: 4, note: 'GUST SHRINKS DROP RING' },
  { town: 'ASHWICK', windKt: 24, gustKt: 29, fireEtaMin: 6, note: 'SMOKE OVER RWY 27' },
  { town: 'KESTREL ROW', windKt: 19, gustKt: 23, fireEtaMin: 9, note: 'RIDGE LIFT STRONG' },
];
export function worstGust() { return Math.max(...FORECAST.map(f => f.gustKt)); }
export function forecastLine(f) {
  return `${f.town} FIRE ${f.fireEtaMin} MIN - WIND ${f.windKt}KT GUST ${f.gustKt}KT`;
}
