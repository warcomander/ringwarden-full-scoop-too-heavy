// Crew and callsigns: Mara in the tower, Jonah on the probes, the
// boat herself - Warden 41, known on every frequency in the bay.
export const CREW = [
  { role: 'TOWER', name: 'Mara', callsign: 'CALDERA TOWER 118.7' },
  { role: 'PROBE ENGINEER', name: 'Jonah', callsign: 'WARDEN 41 BACK SEAT' },
  { role: 'PILOT', name: 'You', callsign: 'RINGWARDEN 41' },
];
export function towerCall(text) { return `Mara, tower: "${text}"`; }
