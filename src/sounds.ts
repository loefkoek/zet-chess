import type { Move } from 'chess.js';
import type { GameResult } from './types';

/**
 * Small synthesized sound set. Every sound is built from short noise bursts
 * and sine/triangle tones, so the app ships no audio files and works offline.
 */

type SoundName =
  | 'move'
  | 'capture'
  | 'castle'
  | 'check'
  | 'promote'
  | 'win'
  | 'lose'
  | 'draw';

let context: AudioContext | null = null;
let master: GainNode | null = null;
let noise: AudioBuffer | null = null;

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;

  try {
    if (!context) {
      context = new Ctor();
      master = context.createGain();
      master.gain.value = 0.5;
      master.connect(context.destination);
    }
    if (context.state === 'suspended') void context.resume();
  } catch {
    return null;
  }
  return context;
}

// Browsers only allow sound after a user gesture. Unlock on the first tap or key.
if (typeof window !== 'undefined') {
  const unlock = () => {
    audio();
  };
  window.addEventListener('pointerdown', unlock, { capture: true, passive: true });
  window.addEventListener('keydown', unlock, { capture: true, passive: true });
}

function noiseSource(ctx: AudioContext): AudioBufferSourceNode {
  if (!noise) {
    const length = Math.floor(ctx.sampleRate * 0.4);
    noise = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
  }
  const source = ctx.createBufferSource();
  source.buffer = noise;
  return source;
}

interface HitOptions {
  /** Seconds from now. */
  at?: number;
  /** Bandpass center of the wooden knock, in Hz. */
  freq: number;
  /** Length of the noise knock, in seconds. */
  length: number;
  gain: number;
  /** Low body thump underneath the knock, in Hz. */
  body: number;
}

function knock(ctx: AudioContext, out: AudioNode, options: HitOptions) {
  const t = ctx.currentTime + (options.at ?? 0);
  const bus = ctx.createGain();
  bus.gain.value = options.gain;
  bus.connect(out);

  const source = noiseSource(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = options.freq * (0.96 + Math.random() * 0.08);
  filter.Q.value = 1.1;
  const envelope = ctx.createGain();
  envelope.gain.setValueAtTime(0.0001, t);
  envelope.gain.exponentialRampToValueAtTime(1, t + 0.004);
  envelope.gain.exponentialRampToValueAtTime(0.0001, t + options.length);
  source.connect(filter).connect(envelope).connect(bus);
  source.start(t);
  source.stop(t + options.length + 0.02);

  const thump = ctx.createOscillator();
  thump.type = 'sine';
  thump.frequency.setValueAtTime(options.body * (0.96 + Math.random() * 0.08), t);
  thump.frequency.exponentialRampToValueAtTime(options.body * 0.62, t + options.length * 1.6);
  const thumpGain = ctx.createGain();
  thumpGain.gain.setValueAtTime(0.0001, t);
  thumpGain.gain.exponentialRampToValueAtTime(0.9, t + 0.006);
  thumpGain.gain.exponentialRampToValueAtTime(0.0001, t + options.length * 2.2);
  thump.connect(thumpGain).connect(bus);
  thump.start(t);
  thump.stop(t + options.length * 2.2 + 0.02);
}

function bell(
  ctx: AudioContext,
  out: AudioNode,
  freq: number,
  start: number,
  length: number,
  gain: number,
  type: OscillatorType = 'sine',
) {
  const t = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.value = freq;
  const envelope = ctx.createGain();
  envelope.gain.setValueAtTime(0.0001, t);
  envelope.gain.exponentialRampToValueAtTime(gain, t + 0.012);
  envelope.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(envelope).connect(out);
  osc.start(t);
  osc.stop(t + length + 0.02);
}

function playMove(ctx: AudioContext, out: AudioNode) {
  knock(ctx, out, { freq: 1700, length: 0.055, gain: 0.6, body: 195 });
}

function playCapture(ctx: AudioContext, out: AudioNode) {
  knock(ctx, out, { freq: 900, length: 0.085, gain: 0.85, body: 118 });
  knock(ctx, out, { at: 0.05, freq: 1300, length: 0.06, gain: 0.42, body: 150 });
}

function playCastle(ctx: AudioContext, out: AudioNode) {
  knock(ctx, out, { freq: 1650, length: 0.05, gain: 0.55, body: 185 });
  knock(ctx, out, { at: 0.11, freq: 1750, length: 0.05, gain: 0.5, body: 200 });
}

function playCheck(ctx: AudioContext, out: AudioNode) {
  knock(ctx, out, { freq: 1700, length: 0.055, gain: 0.55, body: 195 });
  bell(ctx, out, 880, 0.03, 0.32, 0.16, 'triangle');
  bell(ctx, out, 1320, 0.05, 0.26, 0.1, 'sine');
}

function playPromote(ctx: AudioContext, out: AudioNode) {
  knock(ctx, out, { freq: 1500, length: 0.06, gain: 0.5, body: 170 });
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, index) => {
    bell(ctx, out, freq, 0.05 + index * 0.065, 0.3, 0.11, 'triangle');
  });
}

function playWin(ctx: AudioContext, out: AudioNode) {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, index) => {
    bell(ctx, out, freq, index * 0.09, 0.55, 0.13, 'triangle');
  });
  bell(ctx, out, 261.63, 0, 0.6, 0.08, 'sine');
}

function playLose(ctx: AudioContext, out: AudioNode) {
  bell(ctx, out, 392, 0, 0.42, 0.13, 'triangle');
  bell(ctx, out, 311.13, 0.16, 0.55, 0.13, 'triangle');
  bell(ctx, out, 196, 0.16, 0.6, 0.07, 'sine');
}

function playDraw(ctx: AudioContext, out: AudioNode) {
  bell(ctx, out, 440, 0, 0.35, 0.1, 'triangle');
  bell(ctx, out, 440, 0.18, 0.45, 0.09, 'triangle');
}

export function playSound(name: SoundName) {
  const ctx = audio();
  if (!ctx || !master) return;
  try {
    switch (name) {
      case 'move':
        playMove(ctx, master);
        break;
      case 'capture':
        playCapture(ctx, master);
        break;
      case 'castle':
        playCastle(ctx, master);
        break;
      case 'check':
        playCheck(ctx, master);
        break;
      case 'promote':
        playPromote(ctx, master);
        break;
      case 'win':
        playWin(ctx, master);
        break;
      case 'lose':
        playLose(ctx, master);
        break;
      case 'draw':
        playDraw(ctx, master);
        break;
    }
  } catch {
    /* Sound must never break a move. */
  }
}

/** Pick the right sound for a move that has just been played. */
export function playMoveSound(move: Move, inCheck: boolean, result: GameResult | null) {
  if (result) {
    playSound(result.kind === 'win' ? 'win' : result.kind === 'loss' ? 'lose' : 'draw');
    return;
  }
  if (inCheck) {
    playSound('check');
    return;
  }
  if (move.flags.includes('k') || move.flags.includes('q')) {
    playSound('castle');
    return;
  }
  if (move.flags.includes('c') || move.flags.includes('e')) {
    playSound('capture');
    return;
  }
  if (move.flags.includes('p')) {
    playSound('promote');
    return;
  }
  playSound('move');
}
