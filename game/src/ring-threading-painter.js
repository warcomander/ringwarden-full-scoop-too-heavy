// Ring painter: huge glowing rendezvous rings in the sky. The active
// ring frames the aircraft, the next rings shrink along the route,
// each labelled with kind, town and countdown. Gusts visibly squeeze
// the active ring into an ellipse with warning chevrons.
export function paintRing(ctx, x, y, radius, opts) {
  const squeeze = opts.squeeze || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(squeeze, 1);
  const glow = ctx.createRadialGradient(0, 0, radius * 0.72, 0, 0, radius * 1.22);
  glow.addColorStop(0, 'rgba(255,210,80,0)');
  glow.addColorStop(0.78, opts.active ? 'rgba(255,205,60,0.4)' : 'rgba(120,220,255,0.28)');
  glow.addColorStop(1, 'rgba(255,205,60,0)');
  ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, 0, radius * 1.22, 0, 7); ctx.fill();
  ctx.lineWidth = Math.max(5, radius * 0.075);
  ctx.strokeStyle = opts.active ? '#ffd23c' : 'rgba(140,225,255,0.9)';
  ctx.shadowColor = opts.active ? '#ffae00' : '#38b6e8'; ctx.shadowBlur = 22;
  ctx.beginPath(); ctx.arc(0, 0, radius, 0, 7); ctx.stroke();
  ctx.lineWidth = Math.max(2, radius * 0.028);
  ctx.strokeStyle = '#ffffff'; ctx.shadowBlur = 0;
  ctx.beginPath(); ctx.arc(0, 0, radius * 0.94, 0, 7); ctx.stroke();
  // segment ticks around the ring
  ctx.fillStyle = opts.active ? '#fff3c4' : '#dff4ff';
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    ctx.save(); ctx.rotate(a); ctx.fillRect(radius - 3, -3, 7, 6); ctx.restore();
  }
  // chevrons pointing through the centre
  ctx.fillStyle = opts.active ? '#ffd23c' : 'rgba(140,225,255,0.95)';
  for (const dy of [-radius * 0.52, radius * 0.52]) {
    ctx.beginPath(); ctx.moveTo(-radius * 0.16, dy - 9); ctx.lineTo(radius * 0.16, dy - 9);
    ctx.lineTo(0, dy + 12); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  if (opts.label) {
    ctx.font = `900 ${opts.labelSize || 17}px system-ui`;
    const w = ctx.measureText(opts.label).width + 22;
    const lx = x - w / 2, ly = opts.labelInside ? y - radius + 12 : y - radius - 40;
    ctx.fillStyle = 'rgba(10,16,24,0.86)';
    ctx.beginPath(); ctx.roundRect(lx, ly, w, 30, 7); ctx.fill();
    ctx.strokeStyle = opts.active ? '#ffd23c' : '#7fd4f2'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
    ctx.fillText(opts.label, x, ly + 21); ctx.textAlign = 'left';
  }
}
export function paintRingRoute(ctx, scene) {
  if (scene === 1) {
    // next rings shrinking along the route to the airport
    paintRing(ctx, 892, 176, 58, { label: 'DROP RING 0:38', labelSize: 13 });
    paintRing(ctx, 1052, 160, 38, {});
    paintRing(ctx, 1172, 128, 25, {});
    // active ring framing the aircraft, gust-squeezed
    paintRing(ctx, 545, 252, 152, { active: true, squeeze: 0.92,
      label: 'CLIMB RING 18/36 - 0:07', labelInside: true });
  } else if (scene === 2) {
    paintRing(ctx, 1006, 172, 44, { label: 'HOME RING 0:51', labelSize: 12 });
    paintRing(ctx, 640, 240, 140, { active: true, squeeze: 0.95,
      label: 'DROP RING 19/36 - 0:04', labelInside: true });
  } else if (scene === 3) {
    paintRing(ctx, 786, 208, 82, { active: true, squeeze: 1,
      label: 'HOME RING 20/36 - RWY 27 FINAL - 0:09', labelInside: true });
    paintRing(ctx, 1086, 150, 32, {});
  } else {
    paintRing(ctx, 392, 218, 88, { active: true, label: 'SCOOP RING 33/36', labelInside: true });
    paintRing(ctx, 600, 192, 60, { label: 'CLIMB RING', labelSize: 12 });
    paintRing(ctx, 752, 176, 42, { label: 'DROP RING', labelSize: 11 });
    paintRing(ctx, 876, 138, 29, {});
  }
}
