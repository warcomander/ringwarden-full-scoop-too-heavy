// Flight model: bank turns the boat, pitch trades speed for height,
// throttle fights the tank. Heavy boats answer late and stall early.
import { stallKt } from './scoop-weight-ring-climb.js';
export function newFlightState() {
  return { x: 0, headingDeg: 268, altFt: 640, speedKt: 104, bank: -0.34,
    pitch: 0.06, throttle: 0.86, tankT: 4.2, ringsDone: 17, score: 18450,
    dropsDone: 11, frontEtaMin: 4, call: 'HALF', landed: false };
}
export function stepFlight(s, dt, input) {
  const heavy = 1 + s.tankT * 0.09;
  s.bank += ((input.roll || 0) * 0.85 - s.bank) * Math.min(1, dt * 2.6 / heavy);
  s.pitch += ((input.pitch || 0) * 0.5 - s.pitch) * Math.min(1, dt * 2.2);
  s.throttle = Math.max(0.2, Math.min(1, s.throttle + (input.throttle || 0) * dt * 0.55));
  const targetSpeed = 58 + s.throttle * 96 - s.pitch * 44 - s.tankT * 2.2;
  s.speedKt += (targetSpeed - s.speedKt) * Math.min(1, dt * 0.8);
  const stall = stallKt(s.tankT);
  const lift = s.speedKt > stall ? s.pitch * 1900 + (s.throttle - 0.62) * 620 - s.tankT * 55 : -900;
  s.vsiFpm = Math.round(lift);
  s.altFt = Math.max(40, s.altFt + lift * dt / 60);
  s.headingDeg = (s.headingDeg + s.bank * 26 * dt + 360) % 360;
  s.x += Math.cos(s.bank) * s.speedKt * dt * 0.01;
  s.ringDistanceM = Math.max(0, (s.ringDistanceM ?? 420) - s.speedKt * 0.514 * dt);
  return s;
}
export function landingCheck(s) {
  if (s.altFt > 260 || s.speedKt > 118) return null;
  return s.speedKt >= 80 ? 'TOUCHDOWN RWY 27' : 'STALL DROP - HULL SLAM';
}
