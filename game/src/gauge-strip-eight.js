// Eight round lit gauges along the bottom: ALT SPD HDG VSI RPM FUEL
// TANK HULL, needles and values, the instruments-lit proof.
export function paintGauges(ctx, state, scene) {
  const vals = [
    ['ALT', scene === 3 ? '380' : '640', 0.42], ['SPD', scene === 3 ? '92' : '104', 0.58],
    ['HDG', '270', 0.75], ['VSI', scene === 3 ? '-420' : '+320', scene === 3 ? 0.3 : 0.62],
    ['RPM', '2190', 0.8], ['FUEL', '58%', 0.58],
    ['TANK', state.tankT.toFixed(1) + 'T', state.tankT / 6], ['HULL', '86%', 0.86],
  ];
  ctx.fillStyle = 'rgba(8,12,18,0.94)'; ctx.fillRect(0, 438, 1280, 42);
  vals.forEach(([label, value, frac], i) => {
    const cx = 512 + i * 56, cy = 459, r = 19;
    ctx.fillStyle = '#101c28'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
    ctx.strokeStyle = '#8fb8cc'; ctx.lineWidth = 1.8; ctx.stroke();
    for (let t = 0; t < 9; t++) {
      const a = Math.PI * 0.75 + t * Math.PI * 1.5 / 8;
      ctx.strokeStyle = '#cfe0ea'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (r - 4), cy + Math.sin(a) * (r - 4));
      ctx.lineTo(cx + Math.cos(a) * (r - 1.5), cy + Math.sin(a) * (r - 1.5));
      ctx.stroke();
    }
    const a = Math.PI * 0.75 + Math.max(0, Math.min(1, frac)) * Math.PI * 1.5;
    ctx.strokeStyle = '#ffd23c'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * (r - 5), cy + Math.sin(a) * (r - 5)); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(cx, cy, 2.6, 0, 7); ctx.fill();
    ctx.font = '900 10px system-ui'; ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff'; ctx.fillText(value, cx, cy - 8);
    ctx.fillStyle = '#9fc4d8'; ctx.fillText(label, cx, cy + 15);
    ctx.textAlign = 'left';
  });
  ctx.fillStyle = '#cfe0ea'; ctx.font = '800 12px system-ui';
  ctx.fillText('ARROWS BANK+PITCH · SHIFT THROTTLE · B DROP · G SCOOP · 1/2/3 CALL', 14, 464);
}
