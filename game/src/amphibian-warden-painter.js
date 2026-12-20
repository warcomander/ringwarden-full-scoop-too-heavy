// The Warden boat: twin-radial amphibian water-bomber, rear three-
// quarter, banking. High wing, twin nacelles with prop discs, stepped
// hull with cheatline and windows, T-tail, wing floats, RINGWARDEN
// lettering. Shaded panels so it reads as a built aircraft at a glance.
export function paintWarden(ctx, cx, cy, s, bank, opts = {}) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(bank); ctx.scale(s, s);
  const cream = ctx.createLinearGradient(0, -90, 0, 90);
  cream.addColorStop(0, '#fdf6e3'); cream.addColorStop(0.55, '#f0dfbc'); cream.addColorStop(1, '#cbb287');
  const red = ctx.createLinearGradient(0, -40, 0, 60);
  red.addColorStop(0, '#e0492f'); red.addColorStop(1, '#9c2418');
  // far wing (behind hull)
  ctx.fillStyle = '#d9c49c';
  ctx.beginPath(); ctx.moveTo(-18, -34); ctx.lineTo(-268, -96); ctx.lineTo(-252, -70);
  ctx.lineTo(-30, -14); ctx.closePath(); ctx.fill();
  ctx.fillStyle = red;
  ctx.beginPath(); ctx.moveTo(-268, -96); ctx.lineTo(-226, -86); ctx.lineTo(-216, -66);
  ctx.lineTo(-252, -70); ctx.closePath(); ctx.fill();
  // T-tail: fin + tailplane
  ctx.fillStyle = cream;
  ctx.beginPath(); ctx.moveTo(-6, 62); ctx.lineTo(14, 138); ctx.lineTo(40, 138);
  ctx.lineTo(30, 58); ctx.closePath(); ctx.fill();
  ctx.fillStyle = red;
  ctx.beginPath(); ctx.moveTo(-96, 140); ctx.lineTo(118, 128); ctx.lineTo(126, 146);
  ctx.lineTo(-84, 158); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fdf6e3'; ctx.font = '900 17px system-ui';
  ctx.fillText('41', 8, 120);
  // hull: stepped boat body, nose up-left toward viewer
  const hull = ctx.createLinearGradient(-40, -70, 30, 90);
  hull.addColorStop(0, '#fff8e6'); hull.addColorStop(0.5, '#efdcb4'); hull.addColorStop(1, '#b99c6e');
  ctx.fillStyle = hull;
  ctx.beginPath();
  ctx.moveTo(-34, -96);
  ctx.quadraticCurveTo(28, -104, 38, -52);
  ctx.quadraticCurveTo(44, 6, 34, 58);
  ctx.lineTo(22, 74); ctx.lineTo(30, 88); ctx.lineTo(8, 96);
  ctx.quadraticCurveTo(-26, 88, -34, 40);
  ctx.quadraticCurveTo(-48, -30, -34, -96);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,64,40,0.55)'; ctx.lineWidth = 2.4; ctx.stroke();
  // cheatline + cabin windows + door
  ctx.fillStyle = red; ctx.fillRect(-38, -18, 76, 13);
  ctx.fillStyle = '#1d3448';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.roundRect(-30 + i * 14, -44, 10, 13, 3); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(90,64,40,0.6)'; ctx.lineWidth = 1.8;
  ctx.strokeRect(-32, -2, 20, 34);
  // cockpit glass
  const glass = ctx.createLinearGradient(0, -96, 0, -58);
  glass.addColorStop(0, '#bfe6f2'); glass.addColorStop(1, '#2c5a74');
  ctx.fillStyle = glass;
  ctx.beginPath(); ctx.moveTo(-30, -92); ctx.quadraticCurveTo(2, -102, 26, -84);
  ctx.lineTo(20, -58); ctx.lineTo(-26, -58); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#31424f'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-2, -98); ctx.lineTo(-2, -58); ctx.stroke();
  // near wing over hull with lettering
  const wing = ctx.createLinearGradient(0, -70, 0, -6);
  wing.addColorStop(0, '#fdf6e3'); wing.addColorStop(1, '#d8bf92');
  ctx.fillStyle = wing;
  ctx.beginPath(); ctx.moveTo(-24, -52); ctx.lineTo(292, -118); ctx.lineTo(306, -88);
  ctx.lineTo(6, -8); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,64,40,0.5)'; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.fillStyle = red;
  ctx.beginPath(); ctx.moveTo(244, -108); ctx.lineTo(292, -118); ctx.lineTo(306, -88);
  ctx.lineTo(256, -80); ctx.closePath(); ctx.fill();
  // aileron line + rivet rows
  ctx.strokeStyle = 'rgba(110,84,52,0.55)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(30, -30); ctx.lineTo(288, -92); ctx.stroke();
  ctx.fillStyle = 'rgba(110,84,52,0.6)';
  for (let i = 0; i < 16; i++) ctx.fillRect(24 + i * 16, -44 - i * 3.4, 2.2, 2.2);
  ctx.save(); ctx.translate(158, -66); ctx.rotate(-0.185);
  ctx.font = '900 21px system-ui'; ctx.fillStyle = '#9c2418';
  ctx.fillText('RINGWARDEN', 0, 0); ctx.restore();
  // twin nacelles + blurred prop discs
  for (const [nx, ny, ns] of [[-128, -58, 0.92], [128, -72, 1.05]]) {
    ctx.fillStyle = 'rgba(40,44,52,0.28)';
    ctx.beginPath(); ctx.ellipse(nx, ny - 6, 15 * ns, 62 * ns, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(240,240,235,0.5)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(nx, ny - 6, 15 * ns, 62 * ns, 0, 0, 7); ctx.stroke();
    const nac = ctx.createLinearGradient(nx - 20, 0, nx + 20, 0);
    nac.addColorStop(0, '#b03024'); nac.addColorStop(0.5, '#e0492f'); nac.addColorStop(1, '#7e1c12');
    ctx.fillStyle = nac;
    ctx.beginPath(); ctx.roundRect(nx - 21 * ns, ny - 34 * ns, 42 * ns, 86 * ns, 17 * ns); ctx.fill();
    ctx.fillStyle = '#2b2f36';
    ctx.beginPath(); ctx.ellipse(nx, ny - 32 * ns, 17 * ns, 9 * ns, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#f4e8ce';
    ctx.beginPath(); ctx.arc(nx, ny - 34 * ns, 5.5 * ns, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,244,214,0.85)';
    ctx.fillRect(nx - 21 * ns, ny + 26 * ns, 42 * ns, 6 * ns);
  }
  // wing floats on struts
  for (const [fx, fy] of [[-196, 26], [212, 6]]) {
    ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(fx, fy - 52); ctx.lineTo(fx - 8, fy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(fx + 22, fy - 58); ctx.lineTo(fx + 10, fy); ctx.stroke();
    const fl = ctx.createLinearGradient(0, fy, 0, fy + 30);
    fl.addColorStop(0, '#e0492f'); fl.addColorStop(1, '#8c2014');
    ctx.fillStyle = fl;
    ctx.beginPath(); ctx.moveTo(fx - 16, fy); ctx.lineTo(fx + 20, fy);
    ctx.quadraticCurveTo(fx + 26, fy + 22, fx + 2, fy + 30);
    ctx.lineTo(fx - 10, fy + 26); ctx.closePath(); ctx.fill();
  }
  // scoop probes + spray when scooping
  if (opts.scoop) {
    ctx.strokeStyle = '#31424f'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-8, 92); ctx.lineTo(-14, 122); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(16, 92); ctx.lineTo(12, 122); ctx.stroke();
    ctx.fillStyle = 'rgba(210,240,250,0.85)';
    for (let i = 0; i < 46; i++) {
      const x = -70 + (i * 37) % 150, y = 108 + (i * 19) % 52;
      ctx.beginPath(); ctx.arc(x, y, 2.6 + (i % 3), 0, 7); ctx.fill();
    }
  }
  // drop curtain from hull doors
  if (opts.drop) {
    const curt = ctx.createLinearGradient(0, 80, 0, 300);
    curt.addColorStop(0, 'rgba(190,232,248,0.92)'); curt.addColorStop(1, 'rgba(120,200,235,0.25)');
    ctx.fillStyle = curt;
    ctx.beginPath(); ctx.moveTo(-30, 84); ctx.lineTo(30, 84);
    ctx.lineTo(96, 300); ctx.lineTo(-110, 300); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2.4;
    for (let i = 0; i < 9; i++) {
      ctx.beginPath(); ctx.moveTo(-26 + i * 7, 88);
      ctx.lineTo(-96 + i * 24, 298); ctx.stroke();
    }
  }
  ctx.restore();
}
