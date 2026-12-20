// Hangar board scene elements: refit board, town ledger and feats
// wall as lit boards on the apron at dawn, airport behind them.
import { REFITS } from './refit-board-sixteen.js';
import { TOWNS, TOTAL_SOULS } from './towns-seven-souls.js';
import { FEATS } from './feats-ledger-28.js';
function board(ctx, x, y, w, h, title) {
  ctx.fillStyle = 'rgba(10,17,25,0.92)';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 9); ctx.fill();
  ctx.strokeStyle = 'rgba(255,190,90,0.8)'; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.fillStyle = '#ffd23c'; ctx.font = '900 14px system-ui';
  ctx.fillText(title, x + 12, y + 22);
}
export function paintHangarBoards(ctx) {
  board(ctx, 14, 150, 292, 202, 'REFIT BOARD - 16 REFITS');
  ctx.font = '700 11.5px system-ui';
  REFITS.slice(0, 6).forEach((r, i) => {
    ctx.fillStyle = '#e8f0f4'; ctx.fillText(r.name, 26, 184 + i * 28);
    ctx.fillStyle = '#ffd9a0'; ctx.textAlign = 'right';
    ctx.fillText('$' + r.price.toLocaleString('en-US'), 294, 184 + i * 28);
    ctx.textAlign = 'left'; ctx.fillStyle = '#9fc4d8';
    ctx.fillText(r.answers, 26, 198 + i * 28);
  });
  board(ctx, 694, 150, 272, 202, 'TOWN LEDGER - ' + TOTAL_SOULS.toLocaleString('en-US') + ' SOULS');
  ctx.font = '800 12px system-ui';
  TOWNS.forEach((t, i) => {
    const y = 186 + i * 27;
    ctx.fillStyle = '#ffffff'; ctx.fillText(t.name, 706, y);
    ctx.fillStyle = '#ffd9a0'; ctx.textAlign = 'right';
    ctx.fillText(t.souls.toLocaleString('en-US') + ' souls', 954, y); ctx.textAlign = 'left';
    ctx.fillStyle = '#26313d'; ctx.fillRect(706, y + 5, 248, 8);
    ctx.fillStyle = t.breakPct > 55 ? '#8fe388' : '#ffb35c';
    ctx.fillRect(706, y + 5, 248 * t.breakPct / 100, 8);
    ctx.fillStyle = '#cfe0ea'; ctx.font = '700 10.5px system-ui';
    ctx.fillText('break ' + t.breakPct + '% fire ' + t.etaMin + 'm', 830, y + 13);
    ctx.font = '800 12px system-ui';
  });
  ctx.fillStyle = 'rgba(10,17,25,0.85)';
  ctx.beginPath(); ctx.roundRect(330, 392, 620, 20, 6); ctx.fill();
  ctx.fillStyle = '#ffe9c9'; ctx.font = '800 12px system-ui'; ctx.textAlign = 'center';
  ctx.fillText('FEATS WALL 21/24 - ' + FEATS.slice(0, 4).join(' · '), 640, 406);
  ctx.textAlign = 'left';
}
export function paintTouchdownDebrief(ctx) {
  // Debrief board after the last landing: grade, sink rate,
  // centreline, fuel and runway margin - proof landings are judged.
  board(ctx, 262, 118, 330, 196, 'TOUCHDOWN DEBRIEF - RWY 27');
  ctx.fillStyle = '#8fe388'; ctx.font = '900 54px system-ui';
  ctx.fillText('GRADE S', 284, 182);
  ctx.font = '800 14px system-ui'; ctx.fillStyle = '#e8f0f4';
  const rows = [
    'Sink rate        212 fpm - greased',
    'Centreline       1.8 m left',
    'Touchdown        92 kt at the marks',
    'Runway margin    +262 m to the fence',
    'Fuel left        41% - rings 36/36',
    'Souls safe       10,480 / 11,815',
  ];
  rows.forEach((r, i) => ctx.fillText(r, 284, 208 + i * 19));
  board(ctx, 610, 118, 300, 196, 'HANGAR BOARD - FEATS 24/28');
  ctx.font = '700 12px system-ui'; ctx.fillStyle = '#e8f0f4';
  REFITS.slice(0, 4).forEach((r, i) =>
    ctx.fillText(r.name + ' - ' + r.answers, 622, 154 + i * 20));
  ctx.fillStyle = '#ffd9a0'; ctx.font = '800 12.5px system-ui';
  ctx.fillText('WARDEN OF THE BAY - career rank', 622, 250);
  ctx.fillText('Seven towns breathing. Mara signs the log.', 622, 272);
  ctx.fillText('Next dawn sortie 05:47 - scoop ring lit.', 622, 294);
}
