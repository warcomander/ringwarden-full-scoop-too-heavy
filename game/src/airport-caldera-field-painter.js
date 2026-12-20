// Caldera Field painter: the airport is a place, not a label. Runway
// 27 with threshold bars, the big 27, centreline, touchdown marks,
// edge lights, PAPI, taxiway, tower, hangars, apron and windsock.
import { papiLights } from './runway-final-approach.js';
export function paintAirportBackground(ctx, x, y, s) {
  // plateau + apron
  ctx.fillStyle = '#3c4a3a';
  ctx.beginPath(); ctx.moveTo(x - 30 * s, y + 46 * s); ctx.lineTo(x + 330 * s, y + 46 * s);
  ctx.lineTo(x + 368 * s, y + 78 * s); ctx.lineTo(x - 58 * s, y + 78 * s); ctx.closePath(); ctx.fill();
  // runway strip in perspective, heading away right
  ctx.fillStyle = '#2b2f36';
  ctx.beginPath(); ctx.moveTo(x, y + 44 * s); ctx.lineTo(x + 300 * s, y + 30 * s);
  ctx.lineTo(x + 322 * s, y + 44 * s); ctx.lineTo(x + 18 * s, y + 62 * s); ctx.closePath(); ctx.fill();
  // threshold bars + centreline dashes
  ctx.fillStyle = '#f4f1e6';
  for (let i = 0; i < 6; i++) ctx.fillRect(x + 8 * s + i * 3.2 * s, y + (45 + i * 0.4) * s, 2 * s, 13 * s);
  for (let i = 0; i < 9; i++) {
    const t = i / 9, cx = x + (52 + t * 248) * s, cy = y + (51 - t * 9) * s;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.045);
    ctx.fillRect(0, 0, (20 - t * 9) * s, 2.6 * s); ctx.restore();
  }
  // big 27 near threshold
  ctx.save(); ctx.translate(x + 40 * s, y + 60 * s); ctx.transform(1, -0.06, -0.35, 0.62, 0, 0);
  ctx.font = `900 ${30 * s}px system-ui`; ctx.fillStyle = '#ffffff';
  ctx.fillText('27', 0, 0); ctx.restore();
  // edge lights
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath(); ctx.arc(x + (4 + t * 306) * s, y + (43 - t * 12) * s, 2.4 * s, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(x + (20 + t * 306) * s, y + (63 - t * 18) * s, 2.4 * s, 0, 7); ctx.fill();
  }
  // PAPI left of threshold
  papiLights(3).forEach((c, i) => {
    ctx.fillStyle = c === 'red' ? '#ff3b30' : '#ffffff';
    ctx.beginPath(); ctx.arc(x - 16 * s + i * 8 * s, y + 52 * s, 3 * s, 0, 7); ctx.fill();
    ctx.strokeStyle = '#14181e'; ctx.lineWidth = 1; ctx.stroke();
  });
  // taxiway + apron
  ctx.fillStyle = '#454b52';
  ctx.beginPath(); ctx.moveTo(x + 120 * s, y + 56 * s); ctx.lineTo(x + 210 * s, y + 50 * s);
  ctx.lineTo(x + 236 * s, y + 76 * s); ctx.lineTo(x + 128 * s, y + 76 * s); ctx.closePath(); ctx.fill();
  // hangars with lit doors
  for (let i = 0; i < 3; i++) {
    const hx = x + (196 + i * 52) * s, hy = y + 34 * s;
    ctx.fillStyle = ['#6b7c8c', '#7d6a58', '#5f7268'][i];
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + 8 * s, hy - 20 * s);
    ctx.lineTo(hx + 38 * s, hy - 20 * s); ctx.lineTo(hx + 46 * s, hy); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd873'; ctx.fillRect(hx + 10 * s, hy - 15 * s, 26 * s, 15 * s);
    ctx.strokeStyle = 'rgba(30,34,40,0.7)'; ctx.lineWidth = 1.4 * s;
    for (let d = 1; d < 4; d++) { ctx.beginPath(); ctx.moveTo(hx + (10 + d * 6.5) * s, hy - 15 * s); ctx.lineTo(hx + (10 + d * 6.5) * s, hy); ctx.stroke(); }
  }
  // control tower
  const tx = x + 168 * s, ty = y + 36 * s;
  ctx.fillStyle = '#d8cfba'; ctx.fillRect(tx, ty - 52 * s, 13 * s, 52 * s);
  ctx.fillStyle = '#22303e'; ctx.fillRect(tx - 6 * s, ty - 66 * s, 25 * s, 15 * s);
  ctx.fillStyle = '#9fd8e8';
  for (let i = 0; i < 4; i++) ctx.fillRect(tx - 4 * s + i * 6 * s, ty - 63 * s, 4.4 * s, 8 * s);
  ctx.strokeStyle = '#d8cfba'; ctx.lineWidth = 2 * s;
  ctx.beginPath(); ctx.moveTo(tx + 6 * s, ty - 66 * s); ctx.lineTo(tx + 6 * s, ty - 82 * s); ctx.stroke();
  ctx.fillStyle = '#ff3b30'; ctx.beginPath(); ctx.arc(tx + 6 * s, ty - 83 * s, 2.6 * s, 0, 7); ctx.fill();
  // windsock
  const wx = x + 92 * s, wy = y + 40 * s;
  ctx.strokeStyle = '#e8e2d2'; ctx.lineWidth = 2 * s;
  ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx, wy - 30 * s); ctx.stroke();
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 ? '#ffffff' : '#ff7a2f';
    ctx.beginPath(); ctx.moveTo(wx + i * 9 * s, wy - 30 * s + i * 1.6 * s);
    ctx.lineTo(wx + (i + 1) * 9 * s, wy - 28.4 * s + i * 1.6 * s);
    ctx.lineTo(wx + (i + 1) * 9 * s, wy - 22 * s + i * 1.6 * s);
    ctx.lineTo(wx + i * 9 * s, wy - 21 * s + i * 1.6 * s); ctx.closePath(); ctx.fill();
  }
  ctx.font = `900 ${15 * s}px system-ui`; ctx.fillStyle = '#fff3d6';
  ctx.shadowColor = '#000'; ctx.shadowBlur = 5;
  ctx.fillText('CALDERA FIELD RWY 27', x + 30 * s, y + 92 * s);
  ctx.shadowBlur = 0;
}
export function paintRunwayFinal(ctx) {
  // Final approach: runway huge ahead, threshold near, far end small.
  const horizonY = 240;
  ctx.fillStyle = '#33463a'; ctx.fillRect(0, horizonY, 1280, 228);
  for (let i = 0; i < 160; i++) {
    const x = (i * 83) % 1280, y = horizonY + 8 + (i * 31) % 150;
    ctx.strokeStyle = 'rgba(24,52,38,0.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 3, y - 10); ctx.stroke();
  }
  // runway trapezoid: near edge bottom centre-right, far end at horizon
  const nearL = 575, nearR = 995, farL = 748, farR = 824, nearY = 412, farY = horizonY + 6;
  ctx.fillStyle = '#262b32';
  ctx.beginPath(); ctx.moveTo(nearL, nearY); ctx.lineTo(nearR, nearY);
  ctx.lineTo(farR, farY); ctx.lineTo(farL, farY); ctx.closePath(); ctx.fill();
  // centreline dashes shrinking with distance
  ctx.fillStyle = '#f6f2e4';
  for (let i = 0; i < 10; i++) {
    const t = i / 10, t2 = t + 0.045;
    const y1 = nearY - (nearY - farY) * t, y2 = nearY - (nearY - farY) * t2;
    const cx1 = (nearL + nearR) / 2 + ((farL + farR) / 2 - (nearL + nearR) / 2) * t;
    const cx2 = (nearL + nearR) / 2 + ((farL + farR) / 2 - (nearL + nearR) / 2) * t2;
    const w1 = 13 * (1 - t * 0.85), w2 = 13 * (1 - t2 * 0.85);
    ctx.beginPath(); ctx.moveTo(cx1 - w1 / 2, y1); ctx.lineTo(cx1 + w1 / 2, y1);
    ctx.lineTo(cx2 + w2 / 2, y2); ctx.lineTo(cx2 - w2 / 2, y2); ctx.closePath(); ctx.fill();
  }
  // threshold bars across near end
  for (let i = 0; i < 8; i++) {
    const x = nearL + 34 + i * 50;
    ctx.save(); ctx.translate(x, nearY - 6); ctx.transform(1, 0, -0.16, 1, 0, 0);
    ctx.fillRect(0, -44, 24, 44); ctx.restore();
  }
  // touchdown zone marks
  ctx.fillRect(640, 356, 20, 44); ctx.fillRect(902, 356, 20, 44);
  ctx.fillRect(676, 330, 15, 32); ctx.fillRect(866, 330, 15, 32);
  // big 27 painted on the asphalt, perspective-squashed
  ctx.save(); ctx.translate(716, 398); ctx.transform(1.15, 0, -0.2, 0.46, 0, 0);
  ctx.font = '900 82px system-ui'; ctx.fillStyle = '#ffffff';
  ctx.fillText('27', 0, 0); ctx.restore();
  // edge lights both sides receding
  for (let i = 0; i < 12; i++) {
    const t = i / 11, y = nearY - (nearY - farY) * t;
    const lx = nearL + (farL - nearL) * t - 12, rx = nearR + (farR - nearR) * t + 12;
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath(); ctx.arc(lx, y, 4.4 - t * 2.6, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(rx, y, 4.4 - t * 2.6, 0, 7); ctx.fill();
  }
  // PAPI left of touchdown
  papiLights(3).forEach((c, i) => {
    ctx.fillStyle = '#14181e'; ctx.fillRect(478 + i * 30, 336, 24, 18);
    ctx.fillStyle = c === 'red' ? '#ff3b30' : '#ffffff';
    ctx.beginPath(); ctx.arc(490 + i * 30, 345, 7, 0, 7); ctx.fill();
  });
  ctx.font = '900 15px system-ui'; ctx.fillStyle = '#fff3d6';
  ctx.shadowColor = '#000'; ctx.shadowBlur = 4;
  ctx.fillText('PAPI 2 RED 2 WHITE - ON GLIDE', 452, 372);
  // taxiway, apron, hangars, tower to the right of the runway
  ctx.fillStyle = '#454b52';
  ctx.beginPath(); ctx.moveTo(1024, 452); ctx.lineTo(1280, 452); ctx.lineTo(1280, 330); ctx.lineTo(880, 300); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#ffd23c'; ctx.lineWidth = 4; ctx.setLineDash([16, 12]);
  ctx.beginPath(); ctx.moveTo(1040, 440); ctx.lineTo(920, 312); ctx.stroke(); ctx.setLineDash([]);
  paintAirportBackground(ctx, 918, 190, 0.8);
  ctx.shadowBlur = 0;
}
