// Keyboard + mouse: arrows/WASD bank and pitch, Shift/Ctrl throttle,
// B drop curtain, G scoop, 1/2/3 your call, L final approach, R restart.
// Mouse drag banks and pitches toward the pointer.
export function bindInput(state, hooks) {
  const keys = new Set();
  addEventListener('keydown', e => {
    keys.add(e.code);
    if (e.code === 'Digit1') hooks.call(1);
    if (e.code === 'Digit2') hooks.call(2);
    if (e.code === 'Digit3') hooks.call(3);
    if (e.code === 'KeyB') hooks.drop();
    if (e.code === 'KeyG') hooks.scoop();
    if (e.code === 'KeyL') hooks.final();
    if (e.code === 'KeyR') hooks.restart();
    if (e.code.startsWith('Arrow')) e.preventDefault();
  });
  addEventListener('keyup', e => keys.delete(e.code));
  let drag = null;
  addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY }; });
  addEventListener('pointerup', () => { drag = null; });
  addEventListener('pointermove', e => {
    if (!drag) return;
    state.mouseRoll = Math.max(-1, Math.min(1, (e.clientX - drag.x) / 160));
    state.mousePitch = Math.max(-1, Math.min(1, (drag.y - e.clientY) / 160));
  });
  return function readInput() {
    return {
      roll: (keys.has('ArrowRight') || keys.has('KeyD') ? 1 : 0)
        - (keys.has('ArrowLeft') || keys.has('KeyA') ? 1 : 0) + (state.mouseRoll || 0),
      pitch: (keys.has('ArrowUp') || keys.has('KeyW') ? 1 : 0)
        - (keys.has('ArrowDown') || keys.has('KeyS') ? 1 : 0) + (state.mousePitch || 0),
      throttle: (keys.has('ShiftLeft') || keys.has('ShiftRight') ? 1 : 0)
        - (keys.has('ControlLeft') || keys.has('ControlRight') ? 1 : 0),
    };
  };
}
