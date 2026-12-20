// World painter: dusk sky, smoke, layered ridges, pine slopes, the
// glittering bay, coastal towns and three fire fronts. Painterly
// gradients and texture strokes, never flat pastel shapes.
function ridge(ctx, baseY, amp, color, seed) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(0, baseY);
  for (let x = 0; x <= 1280; x += 32) {
    const y = baseY - Math.abs(Math.sin(x * 0.011 + seed)) * amp
      - Math.sin(x * 0.043 + seed * 2) * amp * 0.22;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(1280, 480); ctx.lineTo(0, 480); ctx.closePath(); ctx.fill();
}
export function paintSkySeaRidge(ctx, scene) {
  const dawn = scene === 4;
  const sky = ctx.createLinearGradient(0, 0, 0, 360);
  if (dawn) { sky.addColorStop(0, '#2c2a55'); sky.addColorStop(0.55, '#8a4a72'); sky.addColorStop(1, '#f2a65a'); }
  else { sky.addColorStop(0, '#1d3550'); sky.addColorStop(0.5, '#7a5a63'); sky.addColorStop(1, '#e8905a'); }
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1280, 480);
  // sun + glow
  const sunX = dawn ? 1010 : 300, sunY = dawn ? 238 : 196;
  const glow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 150);
  glow.addColorStop(0, 'rgba(255,214,150,0.95)'); glow.addColorStop(1, 'rgba(255,160,90,0)');
  ctx.fillStyle = glow; ctx.fillRect(sunX - 160, sunY - 160, 320, 320);
  ctx.fillStyle = '#ffd9a0'; ctx.beginPath(); ctx.arc(sunX, sunY, 26, 0, 7); ctx.fill();
  // cloud + smoke bands
  for (let i = 0; i < 26; i++) {
    const x = (i * 173) % 1280, y = 36 + (i * 47) % 150, w = 90 + (i * 61) % 170;
    ctx.fillStyle = i % 3 ? 'rgba(52,48,72,0.34)' : 'rgba(90,62,66,0.4)';
    ctx.beginPath(); ctx.ellipse(x, y, w, 13 + (i % 4) * 5, 0, 0, 7); ctx.fill();
  }
  ridge(ctx, 300, 128, '#3d4a63', 1.7);
  ridge(ctx, 336, 96, '#2e4350', 4.2);
  // snow shoulders
  ctx.fillStyle = 'rgba(235,240,248,0.75)';
  for (let i = 0; i < 9; i++) {
    const x = 90 + i * 138, y = 196 + (i % 3) * 22;
    ctx.beginPath(); ctx.moveTo(x - 34, y + 22); ctx.lineTo(x, y); ctx.lineTo(x + 36, y + 24);
    ctx.lineTo(x + 12, y + 14); ctx.lineTo(x, y + 20); ctx.lineTo(x - 14, y + 13); ctx.closePath(); ctx.fill();
  }
  ridge(ctx, 372, 62, '#24403a', 8.9);
  // pine texture strokes on near slope
  ctx.strokeStyle = 'rgba(18,44,34,0.8)'; ctx.lineWidth = 2;
  for (let i = 0; i < 240; i++) {
    const x = (i * 89) % 1280, y = 318 + (i * 37) % 74;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 3, y - 11 - (i % 5) * 2); ctx.stroke();
  }
  // sea with glitter lane
  const sea = ctx.createLinearGradient(0, 356, 0, 480);
  sea.addColorStop(0, '#1d5a6b'); sea.addColorStop(1, '#0e2f42');
  ctx.fillStyle = sea; ctx.fillRect(0, 356, 1280, 124);
  for (let i = 0; i < 190; i++) {
    const x = (i * 67) % 1280, y = 362 + (i * 29) % 104;
    ctx.strokeStyle = i % 4 ? 'rgba(170,220,235,0.35)' : 'rgba(255,196,130,0.65)';
    ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 14 + (i % 4) * 7, y); ctx.stroke();
  }
}
export function paintTownFire(ctx, x0, y0, scale, label) {
  // coastal town: lit houses, church, harbour masts, fire behind
  for (let i = 0; i < 34; i++) {
    const x = x0 + (i * 23) % Math.round(300 * scale);
    const row = Math.floor(i / 12), y = y0 + row * 17 * scale;
    const w = 17 * scale, h = (15 + (i % 4) * 4) * scale;
    ctx.fillStyle = ['#e8dcc8', '#d9c4a8', '#cbb49a', '#e2cfb2'][i % 4];
    ctx.fillRect(x, y - h, w, h);
    ctx.fillStyle = '#8a4636';
    ctx.beginPath(); ctx.moveTo(x - 2, y - h); ctx.lineTo(x + w / 2, y - h - 8 * scale); ctx.lineTo(x + w + 2, y - h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd873';
    ctx.fillRect(x + 3 * scale, y - h + 5 * scale, 3.4 * scale, 4.4 * scale);
    ctx.fillRect(x + 10 * scale, y - h + 8 * scale, 3.4 * scale, 4.4 * scale);
  }
  // church tower
  ctx.fillStyle = '#efe4d0'; ctx.fillRect(x0 + 138 * scale, y0 - 62 * scale, 17 * scale, 62 * scale);
  ctx.fillStyle = '#5a3d4a';
  ctx.beginPath(); ctx.moveTo(x0 + 134 * scale, y0 - 62 * scale);
  ctx.lineTo(x0 + 146 * scale, y0 - 88 * scale); ctx.lineTo(x0 + 159 * scale, y0 - 62 * scale); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd873'; ctx.fillRect(x0 + 143 * scale, y0 - 52 * scale, 6 * scale, 10 * scale);
  // fire front: flame tongues + smoke columns + embers
  for (let i = 0; i < 26; i++) {
    const x = x0 + 8 + i * 12 * scale, base = y0 - 34 * scale - (i % 3) * 7 * scale;
    const h = (26 + (i * 13) % 30) * scale;
    const grad = ctx.createLinearGradient(0, base, 0, base - h);
    grad.addColorStop(0, '#ffdf7a'); grad.addColorStop(0.55, '#ff8a3c'); grad.addColorStop(1, 'rgba(220,60,30,0.15)');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.moveTo(x - 7 * scale, base);
    ctx.quadraticCurveTo(x, base - h, x + 8 * scale, base); ctx.closePath(); ctx.fill();
  }
  for (let i = 0; i < 12; i++) {
    const x = x0 + 20 + i * 26 * scale, y = y0 - 96 * scale - (i % 4) * 16 * scale;
    ctx.fillStyle = 'rgba(58,50,58,0.42)';
    ctx.beginPath(); ctx.ellipse(x, y, 30 * scale, 13 * scale, -0.3, 0, 7); ctx.fill();
  }
  ctx.fillStyle = '#ffb35c';
  for (let i = 0; i < 40; i++) ctx.fillRect(x0 + (i * 41) % Math.round(320 * scale), y0 - 30 - (i * 23) % 90, 2.4, 2.4);
  if (label) {
    ctx.font = '800 13px system-ui'; ctx.fillStyle = '#fff3d6';
    ctx.shadowColor = '#000'; ctx.shadowBlur = 4;
    ctx.fillText(label, x0 + 6, y0 + 18 * scale); ctx.shadowBlur = 0;
  }
}
export function paintLighthouse(ctx, x, y, s) {
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i % 2 ? '#c33d31' : '#f2ead8';
    ctx.fillRect(x - 9 * s + i * s, y - (i + 1) * 15 * s, (18 - i * 2) * s, 15 * s);
  }
  ctx.fillStyle = '#26313d'; ctx.fillRect(x - 7 * s, y - 84 * s, 14 * s, 10 * s);
  ctx.fillStyle = 'rgba(255,230,160,0.4)';
  ctx.beginPath(); ctx.moveTo(x, y - 79 * s); ctx.lineTo(x + 190 * s, y - 104 * s);
  ctx.lineTo(x + 190 * s, y - 56 * s); ctx.closePath(); ctx.fill();
}

export function paintHarbourBoats(ctx) {
  // evacuation boats leaving Caldera harbour under the scoop lane
  for (const [x, y, s] of [[180, 402, 1], [330, 416, 0.8], [86, 424, 0.7]]) {
    ctx.fillStyle = '#e8dcc8';
    ctx.beginPath(); ctx.moveTo(x - 26 * s, y); ctx.lineTo(x + 30 * s, y);
    ctx.lineTo(x + 18 * s, y + 10 * s); ctx.lineTo(x - 16 * s, y + 10 * s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 2.4 * s;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 34 * s); ctx.stroke();
    ctx.fillStyle = 'rgba(250,244,226,0.92)';
    ctx.beginPath(); ctx.moveTo(x + 2 * s, y - 33 * s); ctx.lineTo(x + 20 * s, y - 4 * s);
    ctx.lineTo(x + 2 * s, y - 4 * s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(210,240,250,0.7)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 30 * s, y + 12 * s); ctx.lineTo(x - 62 * s, y + 16 * s); ctx.stroke();
  }
}
