import { GameId } from '../types/game';

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;

function getAudioContext(attemptResume = true): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (attemptResume && audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.25);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  delay = 0,
) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio context restrictions
  }
}

export const soundFX = {
  click(enabled: boolean) {
    if (!enabled) return;
    playTone(540, 0.06, 'triangle', 0.05);
  },
  success(enabled: boolean) {
    if (!enabled) return;
    playTone(523.25, 0.12, 'sine', 0.08, 0);
    playTone(659.25, 0.16, 'sine', 0.08, 0.08);
  },
  error(enabled: boolean) {
    if (!enabled) return;
    playTone(220, 0.16, 'sawtooth', 0.06, 0);
    playTone(175, 0.22, 'sawtooth', 0.06, 0.1);
  },
  stageClear(enabled: boolean) {
    if (!enabled) return;
    playTone(523.25, 0.12, 'triangle', 0.09, 0);
    playTone(659.25, 0.12, 'triangle', 0.09, 0.1);
    playTone(783.99, 0.14, 'triangle', 0.09, 0.2);
    playTone(1046.5, 0.28, 'triangle', 0.1, 0.3);
  },
};

// ============================================================================
// Procedural Challenging Instrumental Soundtrack Engine (Per-Level & Per-Mission)
// ============================================================================

interface MissionThemeConfig {
  bpm: number;
  rootMidi: number; // Base root note
  isBoss: boolean;
  bassOsc: OscillatorType;
  arpOsc: OscillatorType;
  leadOsc: OscillatorType;
  filterCutoff: number;
  bassPattern: readonly (number | null)[]; // Semitone offsets relative to rootMidi (16 steps)
  arpPattern: readonly (number | null)[]; // Semitone offsets relative to rootMidi + 12 (16 steps)
  leadPattern: readonly (number | null)[]; // Semitone offsets relative to rootMidi + 24 (32 steps)
}

// 16-step bass patterns (punchy minor driving grooves)
const BASS_DRIVE_A: readonly (number | null)[] = [
  0, null, 0, 12, 0, null, 7, 10, 8, null, 8, 12, 7, null, 5, 7,
];
const BASS_TACTICAL_B: readonly (number | null)[] = [
  0, 0, null, 0, 3, null, 7, null, 5, 5, null, 5, 10, null, 7, 8,
];
const BASS_CIPHER_C: readonly (number | null)[] = [
  0, null, 7, 0, 10, null, 7, null, 8, null, 3, 8, 7, null, 10, 12,
];
const BASS_BOSS_D: readonly (number | null)[] = [
  0, 0, 12, 0, 7, 0, 10, 7, 8, 8, 15, 8, 7, 5, 3, 7,
];

// 16-step arpeggio ostinatos (minor / Dorian / Phrygian tension)
const ARP_CYBER_A: readonly (number | null)[] = [
  0, 3, 7, 12, 7, 3, 10, 7, 0, 3, 8, 12, 7, 5, 3, 7,
];
const ARP_ALERT_B: readonly (number | null)[] = [
  0, 7, 1, 7, 3, 7, 5, 7, 8, 7, 5, 7, 3, 1, 0, 7,
];
const ARP_STRATEGY_C: readonly (number | null)[] = [
  0, null, 7, 3, 10, null, 7, 5, 8, null, 12, 8, 7, 5, 3, null,
];
const ARP_BAROQUE_D: readonly (number | null)[] = [
  0, 3, 7, 10, 12, 10, 7, 3, 8, 12, 15, 12, 7, 11, 14, 11,
];

// 32-step melodic leads (heroic & challenging motifs)
const LEAD_TECH_1: readonly (number | null)[] = [
  0, null, 3, null, 7, null, 5, 3, 2, null, 3, 5, 7, null, null, null,
  8, null, 7, null, 5, null, 3, 5, 7, null, 10, null, 12, null, 7, null,
];
const LEAD_K3LH_2: readonly (number | null)[] = [
  7, null, 7, 8, 7, null, 5, null, 3, null, 5, 7, 1, null, 0, null,
  7, null, 10, null, 8, null, 7, 5, 3, null, 5, 7, 12, null, null, null,
];
const LEAD_PLG_3: readonly (number | null)[] = [
  0, null, 7, null, 5, 3, 2, null, 3, null, 5, 7, 8, null, 7, null,
  10, null, 8, null, 7, 5, 3, null, 5, null, 3, 2, 0, null, null, null,
];
const LEAD_TOOLS_4: readonly (number | null)[] = [
  12, null, 10, 8, 7, null, 3, null, 5, null, 7, 8, 7, null, null, null,
  12, null, 11, 8, 7, null, 5, 3, 2, null, 5, 7, 12, null, null, null,
];
const LEAD_CPP_5: readonly (number | null)[] = [
  0, 3, 7, null, 10, null, 8, 7, 5, 7, 8, null, 12, null, 7, null,
  15, null, 14, 12, 10, null, 8, 7, 8, 10, 12, null, 15, null, 12, null,
];

const LEVEL_THEMES: Record<
  1 | 2 | 3 | 4 | 5,
  Omit<MissionThemeConfig, 'isBoss' | 'rootMidi' | 'bpm'> & { baseBpm: number; baseRoot: number }
> = {
  1: {
    baseBpm: 118,
    baseRoot: 45, // A2
    bassOsc: 'triangle',
    arpOsc: 'triangle',
    leadOsc: 'sawtooth',
    filterCutoff: 1900,
    bassPattern: BASS_DRIVE_A,
    arpPattern: ARP_CYBER_A,
    leadPattern: LEAD_TECH_1,
  },
  2: {
    baseBpm: 124,
    baseRoot: 50, // D3
    bassOsc: 'sawtooth',
    arpOsc: 'square',
    leadOsc: 'triangle',
    filterCutoff: 1750,
    bassPattern: BASS_TACTICAL_B,
    arpPattern: ARP_ALERT_B,
    leadPattern: LEAD_K3LH_2,
  },
  3: {
    baseBpm: 114,
    baseRoot: 40, // E2
    bassOsc: 'triangle',
    arpOsc: 'sine',
    leadOsc: 'triangle',
    filterCutoff: 2100,
    bassPattern: BASS_CIPHER_C,
    arpPattern: ARP_STRATEGY_C,
    leadPattern: LEAD_PLG_3,
  },
  4: {
    baseBpm: 120,
    baseRoot: 48, // C3
    bassOsc: 'sawtooth',
    arpOsc: 'triangle',
    leadOsc: 'sine',
    filterCutoff: 1850,
    bassPattern: BASS_DRIVE_A,
    arpPattern: ARP_BAROQUE_D,
    leadPattern: LEAD_TOOLS_4,
  },
  5: {
    baseBpm: 126,
    baseRoot: 42, // F#2
    bassOsc: 'sawtooth',
    arpOsc: 'square',
    leadOsc: 'sawtooth',
    filterCutoff: 2050,
    bassPattern: BASS_BOSS_D,
    arpPattern: ARP_BAROQUE_D,
    leadPattern: LEAD_CPP_5,
  },
};

const MISSION_CONFIG_MAP: Record<
  GameId,
  { level: 1 | 2 | 3 | 4 | 5; semitoneShift: number; isBoss: boolean }
> = {
  TECH: { level: 1, semitoneShift: 0, isBoss: false },
  IND4: { level: 1, semitoneShift: 2, isBoss: false },
  ETHICS: { level: 1, semitoneShift: -2, isBoss: false },
  HAKI: { level: 1, semitoneShift: 3, isBoss: false },
  STARTUP: { level: 1, semitoneShift: 5, isBoss: false },
  COMPETENCY_BAB1: { level: 1, semitoneShift: 0, isBoss: true },

  K3LH: { level: 2, semitoneShift: 0, isBoss: false },
  HAZARD: { level: 2, semitoneShift: -2, isBoss: false },
  EMERGENCY: { level: 2, semitoneShift: 2, isBoss: false },
  BUDAYA5R: { level: 2, semitoneShift: -3, isBoss: false },
  ERGONOMICS: { level: 2, semitoneShift: 1, isBoss: false },
  K3LH_COMPETENCY: { level: 2, semitoneShift: 0, isBoss: true },

  QA_PM: { level: 3, semitoneShift: 0, isBoss: false },
  STUDIO_MARKET: { level: 3, semitoneShift: 3, isBoss: false },
  PROJECT_CMD: { level: 3, semitoneShift: 5, isBoss: false },
  REQ_DET: { level: 3, semitoneShift: 2, isBoss: false },
  BAB3_COMPETENCY: { level: 3, semitoneShift: 0, isBoss: true },

  CASE_WORKSHOP: { level: 4, semitoneShift: 0, isBoss: false },
  OS_GUARDIAN: { level: 4, semitoneShift: -2, isBoss: false },
  ASSET_CURATOR: { level: 4, semitoneShift: 2, isBoss: false },
  UI_STUDIO: { level: 4, semitoneShift: 4, isBoss: false },
  ALGO_ARCHITECT: { level: 4, semitoneShift: -3, isBoss: false },
  DB: { level: 4, semitoneShift: 5, isBoss: false },
  BAB4_COMPETENCY: { level: 4, semitoneShift: 0, isBoss: true },

  CPP_LAB: { level: 5, semitoneShift: 0, isBoss: false },
  SEQ_CPP: { level: 5, semitoneShift: 2, isBoss: false },
  BRANCH_CPP: { level: 5, semitoneShift: 3, isBoss: false },
  LOOP_CPP: { level: 5, semitoneShift: 5, isBoss: false },
  SD: { level: 5, semitoneShift: -2, isBoss: false },
  BAB5_COMPETENCY: { level: 5, semitoneShift: 0, isBoss: true },
};

function resolveMissionTheme(gameId: GameId): MissionThemeConfig {
  const meta = MISSION_CONFIG_MAP[gameId];
  const base = LEVEL_THEMES[meta.level];
  return {
    bpm: base.baseBpm + (meta.isBoss ? 6 : 0),
    rootMidi: base.baseRoot + meta.semitoneShift,
    isBoss: meta.isBoss,
    bassOsc: base.bassOsc,
    arpOsc: base.arpOsc,
    leadOsc: base.leadOsc,
    filterCutoff: meta.isBoss ? base.filterCutoff + 350 : base.filterCutoff,
    bassPattern: base.bassPattern,
    arpPattern: base.arpPattern,
    leadPattern: base.leadPattern,
  };
}

class MissionInstrumentalEngine {
  private timerId: number | null = null;
  private isPlaying = false;
  private activeGameId: GameId | null = null;
  private theme: MissionThemeConfig | null = null;
  private currentStep = 0;
  private nextNoteTime = 0;

  private masterGain: GainNode | null = null;
  private busFilter: BiquadFilterNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private gestureAttached = false;

  private ensureBus(ctx: AudioContext): GainNode {
    if (!this.masterGain || !this.busFilter || !this.compressor) {
      this.compressor = ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-18, ctx.currentTime);
      this.compressor.knee.setValueAtTime(16, ctx.currentTime);
      this.compressor.ratio.setValueAtTime(4, ctx.currentTime);
      this.compressor.attack.setValueAtTime(0.005, ctx.currentTime);
      this.compressor.release.setValueAtTime(0.15, ctx.currentTime);

      this.busFilter = ctx.createBiquadFilter();
      this.busFilter.type = 'lowpass';
      this.busFilter.frequency.setValueAtTime(this.theme?.filterCutoff ?? 1900, ctx.currentTime);
      this.busFilter.Q.setValueAtTime(1.1, ctx.currentTime);

      this.masterGain = ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

      this.busFilter.connect(this.compressor);
      this.compressor.connect(this.masterGain);
      this.masterGain.connect(ctx.destination);
    }
    return this.busFilter ? (this.busFilter as unknown as GainNode) : this.masterGain;
  }

  private attachUnlockGestureListener() {
    if (this.gestureAttached || typeof window === 'undefined') return;
    this.gestureAttached = true;

    const handleGesture = () => {
      const ctx = getAudioContext(true);
      if (ctx && ctx.state === 'running' && this.isPlaying && this.masterGain) {
        this.nextNoteTime = Math.max(this.nextNoteTime, ctx.currentTime + 0.03);
        this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
        this.masterGain.gain.setValueAtTime(
          Math.max(0.0001, this.masterGain.gain.value),
          ctx.currentTime,
        );
        this.masterGain.gain.linearRampToValueAtTime(0.22, ctx.currentTime + 0.25);
      }
      if (!ctx || ctx.state === 'running') {
        window.removeEventListener('pointerdown', handleGesture);
        window.removeEventListener('keydown', handleGesture);
        this.gestureAttached = false;
      }
    };

    window.addEventListener('pointerdown', handleGesture, { passive: true });
    window.addEventListener('keydown', handleGesture, { passive: true });
  }

  private scheduleKick(ctx: AudioContext, dest: AudioNode, time: number, accent: boolean) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(accent ? 142 : 120, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.1);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(accent ? 0.34 : 0.24, time + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.13);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + 0.15);
  }

  private scheduleHiHat(ctx: AudioContext, dest: AudioNode, time: number, open: boolean) {
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx);

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(6800, time);

    const gain = ctx.createGain();
    const dur = open ? 0.09 : 0.032;
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(open ? 0.09 : 0.055, time + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);

    src.connect(hp);
    hp.connect(gain);
    gain.connect(dest);
    src.start(time);
    src.stop(time + dur + 0.01);
  }

  private scheduleSnare(ctx: AudioContext, dest: AudioNode, time: number) {
    // Crisp noise burst
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx);

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2200, time);
    bp.Q.setValueAtTime(0.9, time);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.001, time);
    noiseGain.gain.linearRampToValueAtTime(0.14, time + 0.005);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);

    src.connect(bp);
    bp.connect(noiseGain);
    noiseGain.connect(dest);
    src.start(time);
    src.stop(time + 0.12);

    // Body punch
    const osc = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(195, time);
    osc.frequency.exponentialRampToValueAtTime(115, time + 0.06);

    bodyGain.gain.setValueAtTime(0.001, time);
    bodyGain.gain.linearRampToValueAtTime(0.12, time + 0.004);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, time + 0.075);

    osc.connect(bodyGain);
    bodyGain.connect(dest);
    osc.start(time);
    osc.stop(time + 0.09);
  }

  private scheduleSynthNote(
    ctx: AudioContext,
    dest: AudioNode,
    time: number,
    freq: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    attack = 0.008,
  ) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.0008, time);
    gain.gain.linearRampToValueAtTime(volume, time + attack);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + duration);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + duration + 0.02);
  }

  private scheduleStep(step: number, time: number) {
    const ctx = getAudioContext(false);
    if (!ctx || !this.theme || !this.busFilter) return;

    const theme = this.theme;
    const step16 = step % 16;
    const step32 = step % 32;
    const stepDur = 60 / theme.bpm / 4; // 16th-note duration
    const dest = this.busFilter;

    // 1. Percussion groove
    if (step16 === 0 || step16 === 8 || (step16 === 10 && theme.isBoss)) {
      this.scheduleKick(ctx, dest, time, step16 === 0);
    }
    if (step16 === 4 || step16 === 12) {
      this.scheduleSnare(ctx, dest, time);
    }
    if (theme.isBoss || step % 2 === 0 || step16 === 11 || step16 === 15) {
      this.scheduleHiHat(ctx, dest, time, step16 === 14);
    }

    // 2. Driving bassline
    const bassOffset = theme.bassPattern[step16];
    if (bassOffset !== null) {
      this.scheduleSynthNote(
        ctx,
        dest,
        time,
        midiToFreq(theme.rootMidi + bassOffset),
        stepDur * 1.35,
        theme.bassOsc,
        0.19,
        0.006,
      );
    }

    // 3. Arpeggiated tactical ostinato
    const arpOffset = theme.arpPattern[step16];
    if (arpOffset !== null) {
      this.scheduleSynthNote(
        ctx,
        dest,
        time,
        midiToFreq(theme.rootMidi + 12 + arpOffset),
        stepDur * 0.9,
        theme.arpOsc,
        theme.isBoss ? 0.11 : 0.09,
        0.005,
      );
    }

    // 4. Heroic challenging lead melody (enters subtly on phrase, enriched on boss)
    const leadOffset = theme.leadPattern[step32];
    if (leadOffset !== null) {
      const leadMidi = theme.rootMidi + 24 + leadOffset;
      this.scheduleSynthNote(
        ctx,
        dest,
        time,
        midiToFreq(leadMidi),
        stepDur * 1.7,
        theme.leadOsc,
        0.095,
        0.012,
      );
      if (theme.isBoss && step % 4 === 0) {
        this.scheduleSynthNote(
          ctx,
          dest,
          time,
          midiToFreq(leadMidi + 12),
          stepDur * 1.1,
          'triangle',
          0.045,
          0.01,
        );
      }
    }
  }

  private schedulerTick = () => {
    if (!this.isPlaying || !this.theme) return;
    const ctx = getAudioContext(false);
    if (!ctx || ctx.state !== 'running') return;

    // Prevent catch-up burst if tab was backgrounded
    if (this.nextNoteTime < ctx.currentTime - 0.15) {
      this.nextNoteTime = ctx.currentTime + 0.03;
    }

    const scheduleAheadTime = 0.14;
    const stepDur = 60 / this.theme.bpm / 4;

    while (this.nextNoteTime < ctx.currentTime + scheduleAheadTime) {
      this.scheduleStep(this.currentStep, this.nextNoteTime);
      this.nextNoteTime += stepDur;
      this.currentStep = (this.currentStep + 1) % 64;
    }
  };

  start(gameId: GameId) {
    const nextTheme = resolveMissionTheme(gameId);
    const sameTrack = this.isPlaying && this.activeGameId === gameId;
    this.activeGameId = gameId;
    this.theme = nextTheme;

    const ctx = getAudioContext(true);
    if (!ctx) return;

    this.ensureBus(ctx);
    if (this.busFilter) {
      this.busFilter.frequency.setTargetAtTime(nextTheme.filterCutoff, ctx.currentTime, 0.08);
    }

    if (ctx.state !== 'running') {
      this.attachUnlockGestureListener();
    }

    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
      this.masterGain.gain.setValueAtTime(
        Math.max(0.0001, this.masterGain.gain.value),
        ctx.currentTime,
      );
      this.masterGain.gain.linearRampToValueAtTime(0.22, ctx.currentTime + 0.35);
    }

    if (sameTrack) return;

    this.isPlaying = true;
    this.currentStep = 0;
    this.nextNoteTime = ctx.currentTime + 0.04;

    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
    }
    this.timerId = window.setInterval(this.schedulerTick, 35);
  }

  stop() {
    this.isPlaying = false;
    this.activeGameId = null;

    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }

    const ctx = getAudioContext(false);
    if (ctx && this.masterGain) {
      try {
        this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
        this.masterGain.gain.setValueAtTime(
          Math.max(0.0001, this.masterGain.gain.value),
          ctx.currentTime,
        );
        this.masterGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.14);
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}

export const missionMusic = new MissionInstrumentalEngine();
