// Scoop lane: buoyed harbour lane where the probes drink at 92 kt.
// Outside 84-104 kt the probes cavitate and the tank stays dry.
export const SCOOP_LANE = { name: 'HARBOUR SCOOP LANE', speedKt: 92, lengthM: 1800 };
export function scoopWindow(speedKt) {
  if (speedKt < 84) return 'TOO SLOW - PROBES DRY';
  if (speedKt > 104) return 'TOO FAST - PROBES CAVITATE';
  return 'SCOOPING - TANK FILLING';
}
export function paintScoopLane(ctx, y) {
  ctx.strokeStyle = 'rgba(255,210,60,0.85)'; ctx.lineWidth = 3; ctx.setLineDash([18, 14]);
  ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(620, y - 26); ctx.stroke(); ctx.setLineDash([]);
  for (let i = 0; i < 8; i++) {
    const x = 80 + i * 74, by = y - i * 3.4;
    ctx.fillStyle = i % 2 ? '#ff7a2f' : '#ffffff';
    ctx.beginPath(); ctx.arc(x, by, 6, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffd23c'; ctx.beginPath(); ctx.arc(x, by - 9, 2.6, 0, 7); ctx.fill();
  }
  ctx.font = '900 14px system-ui'; ctx.fillStyle = '#ffe9a8';
  ctx.shadowColor = '#000'; ctx.shadowBlur = 4;
  ctx.fillText('SCOOP LANE 92 KT - RING AT THE FAR BUOY', 150, y + 24);
  ctx.shadowBlur = 0;
}
