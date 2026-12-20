// Event log: every ring, drop and landing writes a line the keeper
// would say, with the numbers that made it matter.
export function ringEvent(ringName, verdict, points) {
  return verdict.clean
    ? `${ringName} threaded - +${points} - keeper marks the wall`
    : `${ringName}: ${verdict.label.toLowerCase()}`;
}
export function dropEvent(town, tankT, breakPct) {
  return `Curtain ${tankT.toFixed(1)}T on ${town} - break now ${breakPct}%`;
}
export function landingEvent(marginM) {
  return marginM >= 0
    ? `Touchdown RWY 27 - stopped ${marginM} m from the fence`
    : `Overrun ${Math.abs(marginM)} m - the fence decides`;
}
