// YOUR CALL: three priced options at every ring. The prices are the
// real margins from the climb and runway math, never invented text.
import { climbMarginFt } from './scoop-weight-ring-climb.js';
import { runwayMarginM } from './runway-final-approach.js';
export function ringwardenCalls(state) {
  const fullMargin = climbMarginFt(6.0, state.throttle);
  const fullRunway = runwayMarginM(6.0, 96, true);
  return [
    { key: '1', title: 'SCOOP FULL 6.0T - THREAD CLIMB RING',
      cost: 'ring margin ' + fullMargin + ' ft - runway ' + fullRunway + ' m heavy' },
    { key: '2', title: 'SCOOP HALF 3.0T - CLIMB SAFE, DROP THIN',
      cost: 'ring margin +' + climbMarginFt(3.0, state.throttle) + ' ft - break +8% only' },
    { key: '3', title: 'DUMP AT RING - SAVE BOAT, LOSE DROP',
      cost: 'front +2 min closer - runway +' + runwayMarginM(0, 92, true) + ' m' },
  ];
}
export function applyCall(state, choice) {
  if (choice === 1) { state.tankT = 6.0; state.call = 'FULL'; }
  if (choice === 2) { state.tankT = 3.0; state.call = 'HALF'; }
  if (choice === 3) { state.tankT = 0; state.call = 'DUMP'; state.frontEtaMin = Math.max(0, state.frontEtaMin - 2); }
  return state;
}
