// Circular minimap: Caldera Bay, the airport with its runway, the
// ring route as glowing dots, six towns and three fire fronts.
export function paintMinimap(ctx, cx, cy, r) {
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip();
  ctx.fillStyle = '#14384a'; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  ctx.fillStyle = '#2c5240';
  ctx.beginPath(); ctx.moveTo(cx - r, cy + r * 0.25);
  ctx.quadraticCurveTo(cx - r * 0.2, cy - r * 0.55, cx + r * 0.45, cy - r * 0.3);
  ctx.quadraticCurveTo(cx + r, cy - r * 0.05, cx + r, cy + r);
  ctx.lineTo(cx - r, cy + r); ctx.closePath(); ctx.fill();
  // ring route dashed with ring dots
  const route = [[-0.62, 0.42], [-0.28, 0.05], [0.08, -0.28], [0.42, -0.12], [0.66, 0.18]];
  ctx.strokeStyle = '#ffd23c'; ctx.lineWidth = 2.4; ctx.setLineDash([5, 4]);
  ctx.beginPath();
  route.forEach(([dx, dy], i) => i ? ctx.lineTo(cx + dx * r, cy + dy * r) : ctx.moveTo(cx + dx * r, cy + dy * r));
  ctx.stroke(); ctx.setLineDash([]);
  route.forEach(([dx, dy], i) => {
    ctx.strokeStyle = i === 1 ? '#ffd23c' : '#7fd4f2'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(cx + dx * r, cy + dy * r, i === 1 ? 8 : 5.5, 0, 7); ctx.stroke();
  });
  // airport: runway bar + label
  ctx.save(); ctx.translate(cx + r * 0.66, cy + r * 0.3); ctx.rotate(-0.5);
  ctx.fillStyle = '#e8e2d2'; ctx.fillRect(-16, -3, 32, 6);
  ctx.fillStyle = '#262b32'; ctx.fillRect(-14, -1.6, 28, 3.2); ctx.restore();
  ctx.font = '900 10px system-ui'; ctx.fillStyle = '#ffffff';
  ctx.fillText('RWY 27', cx + r * 0.42, cy + r * 0.62);
  // towns + fronts
  const towns = [['CALDERA', 0.12, -0.42], ['ASHWICK', 0.55, -0.5], ['MADRONE', -0.45, -0.6]];
  towns.forEach(([name, dx, dy]) => {
    ctx.fillStyle = '#ffd873'; ctx.beginPath(); ctx.arc(cx + dx * r, cy + dy * r, 3.4, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = '800 9px system-ui';
    ctx.fillText(name, cx + dx * r + 6, cy + dy * r + 3);
  });
  [[0.3, -0.62, '4m'], [0.72, -0.34, '6m'], [-0.2, -0.78, '9m']].forEach(([dx, dy, eta]) => {
    ctx.fillStyle = '#ff6b3c';
    ctx.beginPath(); ctx.arc(cx + dx * r, cy + dy * r, 7, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = '900 9px system-ui';
    ctx.fillText(eta, cx + dx * r - 6, cy + dy * r + 3);
  });
  // aircraft arrow
  ctx.save(); ctx.translate(cx - r * 0.28, cy + r * 0.05); ctx.rotate(-0.5);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-7, -6); ctx.lineTo(-4, 0); ctx.lineTo(-7, 6); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,190,90,0.85)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
  ctx.font = '900 11px system-ui'; ctx.fillStyle = '#ffd9a0'; ctx.textAlign = 'center';
  ctx.fillText('CALDERA BAY - RING ROUTE', cx, cy + r + 15); ctx.textAlign = 'left';
}
