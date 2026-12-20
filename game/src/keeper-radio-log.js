// Keeper radio: Mara in the tower names every consequence. The log
// is narration with numbers, so a screenshot reads like a story.
export const KEEPER_LINES = {
  cover: 'Mara, tower: "Ring is lit, Warden. Full scoop will not climb it - your call."',
  drop: 'Mara: "Curtain on the roofs. Caldera break holding at 74%."',
  final: 'Mara: "Final RWY 27, PAPI two and two. Fence is close tonight."',
  dawn: 'Mara: "First light. Seven towns breathing. Bring her home through the last ring."',
};
export function keeperLine(scene) { return KEEPER_LINES[scene] || KEEPER_LINES.cover; }
export function logEvent(log, text) { return [...log.slice(-4), text]; }
