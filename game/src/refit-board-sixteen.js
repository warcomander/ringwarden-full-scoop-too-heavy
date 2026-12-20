// Hangar refit board: 16 refits, each answers a named failure of
// the ring route - gust shrink, heavy climb, short runway, smoke.
export const REFITS = [
  ['RING BEACON ARRAY', 4200, 'ring labels read 2 s earlier'],
  ['GUST VANES', 3100, 'gust shrink halved'],
  ['SCOOP PROBE ARMOUR', 2600, 'probe damage -40%'],
  ['TANK BAFFLES', 3800, 'half scoop slosh removed'],
  ['RIDGE TURBOS', 6900, 'climb margin +90 ft'],
  ['BRAKE CHUTE', 2900, 'stopping -180 m'],
  ['WET-RUNWAY TYRES', 2400, 'wet penalty halved'],
  ['SMOKE FILTERS', 1900, 'crew keeps sight in smoke'],
  ['HULL STEP PLATES', 3300, 'scoop lane 88-100 kt'],
  ['PAPI REPEATER', 1700, 'glide lights on the HUD'],
  ['TOWN RADIO NET', 1500, 'front ETA exact'],
  ['DAWN LAMPS', 2100, 'first sortie at 05:40'],
  ['RING STREAK COUNTER', 1600, 'clean rings chain +600'],
  ['EVAC BOAT RADIO', 1400, 'harbour boats clear the lane'],
  ['FENCE NET', 2700, 'overrun margin +60 m'],
  ['SECOND KEEPER', 2200, 'debrief grade coaching'],
].map(([name, price, answers]) => ({ name, price, answers }));
export function refitTotal() { return REFITS.reduce((s, r) => s + r.price, 0); }
