// Crisis dashboard: banner inversion, sortie checklist, score/tank/
// ring-margin/runway-margin panel, YOUR CALL priced options, keeper
// log. Panels hug the edges so the aircraft, ring and runway own
// the middle of the frame.
import { climbMarginFt } from './scoop-weight-ring-climb.js';
import { runwayMarginM } from './runway-final-approach.js';
import { ringwardenCalls } from './your-call-ringwarden.js';
import { keeperLine } from './keeper-radio-log.js';
function panel(ctx, x, y, w, h, stroke) {
  ctx.fillStyle = 'rgba(9,15,23,0.87)';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 9); ctx.fill();
  ctx.strokeStyle = stroke || 'rgba(255,190,90,0.75)'; ctx.lineWidth = 1.8; ctx.stroke();
}
const SCENES = {
  1: { banner: ['FULL SCOOP = TOO HEAVY FOR THE RING', 'AND TOO HEAVY TO STOP ON RWY 27'],
    sortie: 'SORTIE 5/9 - RINGS 17/36', score: '18,450', souls: '7,940 / 11,815',
    checks: ['Thread SCOOP RING 92 kt', 'Climb ring margin +148 ft', 'Drop ring over CALDERA', 'Home ring - final RWY 27', 'Beat MADRONE to the roofs'],
    forecast: 'MADRONE FIRE 4 MIN - WIND 31KT GUST 38KT', keeper: 'cover', big: '104 KT', alt: '640 FT' },
  2: { banner: ['DROP THROUGH THE RING OR THE TOWN BURNS', 'CALDERA BREAK 62% - FRONT 4 MIN OUT'],
    sortie: 'SORTIE 5/9 - RINGS 19/36', score: '21,780', souls: '8,620 / 11,815',
    checks: ['Scoop ring threaded clean', 'Climb ring dead centre', 'Curtain through DROP RING', 'Home ring - final RWY 27', 'ASHWICK next, 6 min'],
    forecast: 'ASHWICK FIRE 6 MIN - WIND 24KT GUST 29KT', keeper: 'drop', big: '96 KT', alt: '512 FT' },
  3: { banner: ['FINAL RWY 27 - 1,240 M OF RUNWAY', 'LAND HEAVY AND THE FENCE DECIDES'],
    sortie: 'SORTIE 5/9 - RINGS 20/36', score: '24,310', souls: '9,105 / 11,815',
    checks: ['Drop ring threaded', 'Home ring on final', 'PAPI two red two white', 'Touchdown 92 kt, brakes', 'Stop before the fence'],
    forecast: 'SMOKE OVER RWY 27 - WIND 18KT CROSS', keeper: 'final', big: '92 KT', alt: '380 FT' },
  4: { banner: ['TOUCHDOWN RWY 27 - GRADE S', 'SEVEN TOWNS BREATHING - LAST RING HOME'],
    sortie: 'SORTIE 9/9 - RINGS 36/36', score: '41,260', souls: '10,480 / 11,815',
    checks: ['Scoop ring at first light', 'Climb ring - ridge gate', 'Drop ring over ASHWICK', 'Home ring - final RWY 27', 'Feats 24/28 on the wall'],
    forecast: 'KESTREL FIRE 9 MIN - WIND 19KT GUST 23KT', keeper: 'dawn', big: '98 KT', alt: '720 FT' },
};
export function paintHud(ctx, scene, state) {
  const d = SCENES[scene] || SCENES[1];
  // banner
  panel(ctx, 356, 8, 568, 54, '#ffb35c');
  ctx.textAlign = 'center'; ctx.fillStyle = '#ffd23c';
  ctx.font = '900 21px system-ui'; ctx.fillText(d.banner[0], 640, 32);
  ctx.fillStyle = '#ffffff'; ctx.font = '900 17px system-ui';
  ctx.fillText(d.banner[1], 640, 54); ctx.textAlign = 'left';
  // left checklist
  panel(ctx, 8, 8, 252, 138);
  ctx.fillStyle = '#ffd23c'; ctx.font = '900 15px system-ui';
  ctx.fillText(d.sortie, 18, 30);
  ctx.font = '700 13.5px system-ui';
  d.checks.forEach((c, i) => {
    ctx.fillStyle = i < 2 ? '#8fe388' : '#e8f0f4';
    ctx.fillText((i < 2 ? '✓ ' : '○ ') + c, 18, 54 + i * 19);
  });
  ctx.fillStyle = '#ff9a5c'; ctx.font = '900 12.5px system-ui';
  ctx.fillText(d.forecast, 18, 140);
  // right score panel
  panel(ctx, 1028, 8, 244, 118);
  ctx.fillStyle = '#ffffff'; ctx.font = '900 21px system-ui';
  ctx.fillText('SCORE ' + d.score, 1042, 34);
  ctx.fillStyle = '#ffd23c'; ctx.font = '900 13px system-ui';
  ctx.fillText('SOULS SAFE ' + d.souls, 1042, 54);
  const ringMargin = climbMarginFt(state.tankT, state.throttle);
  const rwyMargin = runwayMarginM(state.tankT, 94, true);
  ctx.font = '800 13px system-ui'; ctx.fillStyle = '#cfe0ea';
  ctx.fillText('TANK', 1042, 76); ctx.fillText('RING MARGIN', 1042, 94);
  ctx.fillText('RUNWAY MARGIN', 1042, 112);
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'right';
  ctx.fillText(state.tankT.toFixed(1) + ' / 6.0 T', 1258, 76);
  ctx.fillStyle = ringMargin < 0 ? '#ff6b5c' : '#8fe388';
  ctx.fillText((ringMargin >= 0 ? '+' : '') + ringMargin + ' FT', 1258, 94);
  ctx.fillStyle = rwyMargin < 0 ? '#ff6b5c' : '#8fe388';
  ctx.fillText((rwyMargin >= 0 ? '+' : '') + rwyMargin + ' M', 1258, 112);
  ctx.textAlign = 'left';
  // YOUR CALL
  panel(ctx, 966, 252, 306, 128, '#ff6b5c');
  ctx.fillStyle = '#ffd23c'; ctx.font = '900 14px system-ui';
  ctx.fillText('⚠ YOUR CALL - TANK ' + state.tankT.toFixed(1) + 'T AT THE RING', 978, 272);
  ringwardenCalls(state).forEach((call, i) => {
    const y = 282 + i * 33;
    ctx.fillStyle = ['rgba(150,44,32,0.85)', 'rgba(122,92,26,0.85)', 'rgba(44,84,96,0.85)'][i];
    ctx.beginPath(); ctx.roundRect(976, y, 286, 29, 6); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = '900 11.5px system-ui';
    ctx.fillText('[' + call.key + '] ' + call.title, 984, y + 13);
    ctx.font = '700 11px system-ui'; ctx.fillStyle = '#ffe9c9';
    ctx.fillText(call.cost, 984, y + 26);
  });
  // big speed + altitude readouts
  panel(ctx, 196, 336, 128, 44, 'rgba(140,200,230,0.8)');
  ctx.fillStyle = '#ffffff'; ctx.font = '900 27px system-ui';
  ctx.fillText(d.big, 212, 368);
  panel(ctx, 836, 336, 122, 44, 'rgba(140,200,230,0.8)');
  ctx.fillStyle = '#ffffff'; ctx.fillText(d.alt, 852, 368);
  // keeper log strip
  panel(ctx, 150, 386, 560, 26, 'rgba(255,190,90,0.55)');
  ctx.fillStyle = '#ffe9c9'; ctx.font = 'italic 700 13.5px system-ui';
  ctx.fillText(keeperLine(d.keeper), 162, 404);
  // composition strip
  ctx.fillStyle = 'rgba(8,12,18,0.92)'; ctx.fillRect(0, 414, 1280, 24);
  ctx.fillStyle = '#ffd9a0'; ctx.font = '900 15px system-ui'; ctx.textAlign = 'center';
  ctx.fillText('9 SORTIES x 4 RINGS = 36 RINGS · 7 TOWNS · 16 REFITS · 28 FEATS · RWY 27 1,240 M · RIDGE 1,840 FT', 640, 431);
  ctx.textAlign = 'left';
}
