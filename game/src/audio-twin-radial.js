// Twin radial audio: two detuned saw oscillators through a lowpass,
// pitch following RPM, ring chime and tower click. Starts on first
// input so the browser never blocks it.
export function createAudio() {
  let ctx = null, osc = [], gain = null;
  function start() {
    if (ctx) return;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      gain = ctx.createGain(); gain.gain.value = 0.045;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass'; filter.frequency.value = 420;
      gain.connect(filter); filter.connect(ctx.destination);
      for (const detune of [0, 7]) {
        const o = ctx.createOscillator();
        o.type = 'sawtooth'; o.frequency.value = 74; o.detune.value = detune;
        o.connect(gain); o.start(); osc.push(o);
      }
    } catch { ctx = null; }
  }
  return {
    start,
    setThrottle(t) { osc.forEach(o => { o.frequency.value = 58 + t * 52; }); },
    chime() {
      if (!ctx) return;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = 880;
      g.gain.setValueAtTime(0.12, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.55);
    },
  };
}
