// Cockpit inset on final: yoke, throttle quadrant and flap lever
// over the approach view, so the landing reads flown, not watched.
export function paintCockpitInset(ctx, x, y, bank) {
  ctx.fillStyle = 'rgba(12,18,26,0.92)';
  ctx.beginPath(); ctx.roundRect(x, y, 196, 118, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(255,190,90,0.85)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#ffd9a0'; ctx.font = '900 11px system-ui';
  ctx.fillText('COCKPIT - FINAL RWY 27', x + 12, y + 18);
  // yoke turned with bank
  ctx.save(); ctx.translate(x + 62, y + 72); ctx.rotate(bank);
  ctx.strokeStyle = '#d8cfba'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(0, 0, 30, Math.PI * 0.15, Math.PI * 0.85, true); ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 34); ctx.stroke();
  ctx.fillStyle = '#9c2418'; ctx.beginPath(); ctx.arc(0, 0, 9, 0, 7); ctx.fill();
  ctx.restore();
  // throttle quadrant: two levers at approach power
  ctx.fillStyle = '#26313d'; ctx.fillRect(x + 122, y + 34, 56, 66);
  for (let i = 0; i < 2; i++) {
    const lx = x + 138 + i * 24;
    ctx.strokeStyle = '#8fb8cc'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(lx, y + 92); ctx.lineTo(lx, y + 44); ctx.stroke();
    ctx.fillStyle = i ? '#ffd23c' : '#ff6b5c';
    ctx.beginPath(); ctx.roundRect(lx - 8, y + 36, 16, 14, 4); ctx.fill();
  }
  ctx.fillStyle = '#cfe0ea'; ctx.font = '800 10px system-ui';
  ctx.fillText('THR 62%', x + 126, y + 112);
  ctx.fillText('FLAP 30', x + 24, y + 112);
}
