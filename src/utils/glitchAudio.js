/**
 * Clean Hollywood-style procedural Web Audio synthesizer for cyberpunk UI ticks,
 * silky air-slice glitches, tension risers, and warm sub-bass trailer drops.
 */

let sharedCtx = null;
let muted = false;

function getContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  return sharedCtx;
}

export function isGlitchAudioMuted() {
  return muted;
}

export function setGlitchAudioMuted(nextMuted) {
  muted = Boolean(nextMuted);
}

/**
 * Attempts to resume the shared AudioContext.
 */
export async function unlockGlitchAudio() {
  const ctx = getContext();
  if (!ctx) return false;
  try {
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    return ctx.state === 'running';
  } catch {
    return false;
  }
}

/**
 * Whisper-clean glassy telemetry tick during character decode.
 */
export function playDecodeTick(pitchOffset = 0) {
  if (muted) return;
  const ctx = getContext();
  if (!ctx || ctx.state !== 'running') return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(1650 + pitchOffset, now);
  osc.frequency.exponentialRampToValueAtTime(980 + pitchOffset * 0.5, now + 0.024);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.032, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.032);
}

/**
 * Silky stereo-swept cyber shutter glitch (filtered air transient + tight sub-thump).
 */
export function playGlitchBurst(intensity = 'normal') {
  if (muted) return;
  const ctx = getContext();
  if (!ctx || ctx.state !== 'running') return;

  const now = ctx.currentTime;
  const level = intensity === 'heavy' ? 0.16 : intensity === 'light' ? 0.065 : 0.11;

  // Crisp filtered air-slice burst
  const len = Math.floor(ctx.sampleRate * 0.09);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const ch = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    ch[i] = Math.random() * 2 - 1;
  }

  const sliceCount = intensity === 'heavy' ? 2 : 1;
  for (let i = 0; i < sliceCount; i++) {
    const start = now + i * 0.042;
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(3400 - i * 900, start);
    filter.frequency.exponentialRampToValueAtTime(750, start + 0.065);
    filter.Q.setValueAtTime(2.2, start);

    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (pan) {
      pan.pan.setValueAtTime(i % 2 === 0 ? -0.45 : 0.45, start);
    }

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(level, start + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.07);

    src.connect(filter);
    if (pan) {
      filter.connect(pan);
      pan.connect(gain);
    } else {
      filter.connect(gain);
    }
    gain.connect(ctx.destination);
    src.start(start);
    src.stop(start + 0.075);
  }

  // Tight warm low-end thump (no harsh square buzz)
  const thump = ctx.createOscillator();
  const thumpGain = ctx.createGain();
  thump.type = 'sine';
  thump.frequency.setValueAtTime(125, now);
  thump.frequency.exponentialRampToValueAtTime(44, now + 0.085);

  thumpGain.gain.setValueAtTime(0.0001, now);
  thumpGain.gain.exponentialRampToValueAtTime(level * 1.15, now + 0.006);
  thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);

  thump.connect(thumpGain);
  thumpGain.connect(ctx.destination);
  thump.start(now);
  thump.stop(now + 0.1);
}

/**
 * Smooth reverse-style atmospheric riser swell into the final lock.
 */
export function playIntroRiser() {
  if (muted) return;
  const ctx = getContext();
  if (!ctx || ctx.state !== 'running') return;

  const now = ctx.currentTime;
  const len = Math.floor(ctx.sampleRate * 0.9);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const src = ctx.createBufferSource();
  src.buffer = buf;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(180, now);
  filter.frequency.exponentialRampToValueAtTime(2200, now + 0.85);
  filter.Q.setValueAtTime(3.0, now);

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.11, now + 0.78);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.89);

  src.connect(filter);
  filter.connect(g);
  g.connect(ctx.destination);
  src.start(now);
  src.stop(now + 0.9);
}

/**
 * Rich Hollywood trailer sub-bass drop + warm dark fifth pad bloom.
 */
export function playCinematicImpact() {
  if (muted) return;
  const ctx = getContext();
  if (!ctx || ctx.state !== 'running') return;

  const now = ctx.currentTime;

  // Deep warm sub-bass boom
  const sub = ctx.createOscillator();
  const subGain = ctx.createGain();
  sub.type = 'sine';
  sub.frequency.setValueAtTime(98, now);
  sub.frequency.exponentialRampToValueAtTime(31, now + 0.95);

  subGain.gain.setValueAtTime(0.0001, now);
  subGain.gain.exponentialRampToValueAtTime(0.45, now + 0.018);
  subGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

  sub.connect(subGain);
  subGain.connect(ctx.destination);
  sub.start(now);
  sub.stop(now + 1.2);

  // Dark cinematic fifth pad swell (A2 + E3 low-passed)
  [110, 164.81].forEach((freq) => {
    const osc = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const g = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(620, now);
    lp.frequency.exponentialRampToValueAtTime(180, now + 1.1);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.075, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    osc.connect(lp);
    lp.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.2);
  });

  playGlitchBurst('normal');
}
