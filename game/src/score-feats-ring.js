// Scoring: ring threading, drop curtain and short-field landing all
// feed one score; feats unlock at named thresholds.
import { threadScore } from './rendezvous-ring-envelope.js';
import { dropScore } from './drop-curtain-ballistics.js';
export function ringPoints(verdict, tankT) { return threadScore(verdict, tankT); }
export function dropPoints(tankT, offsetM, deadCentre) { return dropScore(tankT, offsetM, deadCentre); }
export function landingPoints(runwayMargin) {
  if (runwayMargin < 0) return 0;
  return Math.round(600 + Math.max(0, 400 - runwayMargin));
}
export function careerRank(score) {
  if (score > 40000) return 'WARDEN OF THE BAY';
  if (score > 25000) return 'RING KEEPER';
  if (score > 12000) return 'SCOOP PILOT';
  return 'HARBOUR HAND';
}
