// RINGWARDEN main loop: composes sky, sea, town, fire, airport,
// ring route, the Warden boat, minimap, crisis dashboard and gauges.
// Four scenes: cover ring-threading with Caldera Field behind, drop
// curtain through the ring, final approach to RWY 27, dawn hangar
// boards. Playable: bank/pitch/throttle, thread rings, scoop, drop,
// answer YOUR CALL, land on the short runway.
import { paintSkySeaRidge, paintTownFire, paintLighthouse, paintHarbourBoats } from './sky-sea-ridge-painter.js';
import { paintAirportBackground, paintRunwayFinal } from './airport-caldera-field-painter.js';
import { paintRingRoute } from './ring-threading-painter.js';
import { paintWarden } from './amphibian-warden-painter.js';
import { paintHud } from './hud-crisis-dashboard.js';
import { paintGauges } from './gauge-strip-eight.js';
import { paintMinimap } from './minimap-ring-route.js';
import { paintHangarBoards, paintTouchdownDebrief } from './hangar-ledger-board.js';
import { paintScoopLane } from './scoop-lane-buoys.js';
import { newFlightState, stepFlight, landingCheck } from './flight-model-bank-pitch.js';
import { bindInput } from './input-keyboard-mouse.js';
import { applyCall } from './your-call-ringwarden.js';
import { threadVerdict } from './rendezvous-ring-envelope.js';
import { ringForSortie, TOTAL_RINGS } from './ring-route-thirtysix.js';
import { fillStep } from './scoop-weight-ring-climb.js';
import { ringPoints, dropPoints, landingPoints } from './score-feats-ring.js';
import { runwayMarginM } from './runway-final-approach.js';
import { createAudio } from './audio-twin-radial.js';
import { paintCockpitInset } from './cockpit-yoke-inset.js';
import { saveCareer } from './save-career-local.js';

const canvas = document.getElementById('view');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shotScene = Number(params.get('scene') || 0);
let scene = shotScene >= 1 && shotScene <= 4 ? shotScene : 1;
const state = newFlightState();
state.ringDistanceM = 420;
const sceneTank = { 1: 4.2, 2: 5.6, 3: 1.8, 4: 3.0 };
if (shotScene) state.tankT = sceneTank[scene];
const audio = createAudio();
let lastEvent = '';

function render() {
  paintSkySeaRidge(ctx, scene);
  if (scene === 3) {
    paintRunwayFinal(ctx);
    paintRingRoute(ctx, scene);
    paintWarden(ctx, 300, 256, 0.88, -0.24 + state.bank * 0.12, {});
  } else if (scene === 4) {
    paintRunwayFinal(ctx);
    paintTouchdownDebrief(ctx);
    paintWarden(ctx, 640, 330, 0.6, -0.08, {});
  } else if (scene === 2) {
    paintLighthouse(ctx, 128, 372, 0.9);
    paintTownFire(ctx, 452, 374, 1.12, 'CALDERA - 4,210 SOULS - BREAK 62%');
    paintAirportBackground(ctx, 700, 292, 0.72);
    paintRingRoute(ctx, scene);
    paintWarden(ctx, 640, 238, 0.92, -0.22, { drop: true });
    paintMinimap(ctx, 88, 302, 54);
  } else {
    paintLighthouse(ctx, 118, 374, 0.95);
    paintTownFire(ctx, 292, 356, 0.9, 'CALDERA - 4,210 SOULS');
    paintAirportBackground(ctx, 656, 296, 0.86);
    paintScoopLane(ctx, 398);
    paintHarbourBoats(ctx);
    paintRingRoute(ctx, scene);
    paintWarden(ctx, 545, 254, 0.92, -0.24 + state.bank * 0.1, { scoop: true });
    paintMinimap(ctx, 88, 302, 54);
  }
  if (scene === 3) paintCockpitInset(ctx, 14, 262, -0.24);
  paintHud(ctx, scene, state);
  paintGauges(ctx, state, scene);
  if (lastEvent && !shotScene) {
    ctx.fillStyle = 'rgba(10,16,24,0.9)';
    ctx.beginPath(); ctx.roundRect(430, 70, 420, 30, 8); ctx.fill();
    ctx.strokeStyle = '#ffd23c'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.font = '900 15px system-ui'; ctx.textAlign = 'center';
    ctx.fillText(lastEvent, 640, 90); ctx.textAlign = 'left';
  }
}

const hooks = {
  call(choice) { audio.start(); applyCall(state, choice); lastEvent = 'YOUR CALL: ' + state.call + ' - TANK ' + state.tankT.toFixed(1) + 'T'; },
  drop() {
    audio.start();
    if (state.tankT <= 0) { lastEvent = 'TANK DRY - SCOOP AT THE RING FIRST'; return; }
    const pts = dropPoints(state.tankT, 6, true);
    state.score += pts; state.dropsDone += 1; state.tankT = 0;
    lastEvent = 'CURTAIN ON CALDERA +' + pts; saveCareer(state);
  },
  scoop() {
    audio.start();
    const before = state.tankT;
    state.tankT = fillStep(state.tankT, 92, 2);
    lastEvent = state.tankT > before ? 'SCOOPING - TANK ' + state.tankT.toFixed(1) + 'T' : 'TANK FULL';
  },
  final() { scene = scene === 3 ? 1 : 3; lastEvent = scene === 3 ? 'FINAL RWY 27 - PAPI TWO AND TWO' : 'BACK TO THE RING ROUTE'; },
  restart() {
    Object.assign(state, newFlightState()); state.ringDistanceM = 420; scene = 1;
    lastEvent = 'SORTIE RESET - RING 18/36 LIT';
  },
};
const readInput = bindInput(state, hooks);
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!shotScene) {
    stepFlight(state, dt, readInput());
    audio.setThrottle(state.throttle);
    if (state.ringDistanceM <= 0) {
      const ring = ringForSortie(5, state.ringsDone % 4);
      const verdict = threadVerdict(ring, state.bank * 60, state.bank * 57, state.speedKt, 31);
      const pts = ringPoints(verdict, state.tankT);
      state.score += pts; state.ringsDone = Math.min(TOTAL_RINGS, state.ringsDone + 1);
      state.ringDistanceM = 420; lastEvent = verdict.label + (pts ? ' +' + pts : '');
      if (verdict.clean) audio.chime();
      saveCareer(state);
    }
    const landing = scene === 3 ? landingCheck(state) : null;
    if (landing && !state.landed) {
      state.landed = true;
      const margin = runwayMarginM(state.tankT, state.speedKt, true);
      state.score += landingPoints(margin);
      lastEvent = landing + ' - RUNWAY MARGIN ' + margin + ' M';
    }
  }
  render();
  requestAnimationFrame(frame);
}
render();
requestAnimationFrame(frame);
window.__ringwarden = { state, totalRings: TOTAL_RINGS, towns: 7, refits: 16, feats: 28,
  get scene() { return scene; } };
