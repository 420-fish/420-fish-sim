// Web Audio API Synthesizer for high-quality, lightweight sound effects
// This avoids downloading heavy assets and guarantees offline compatibility.

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;

function getAudioContext(): AudioContext | null {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) {
      return null;
    }
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch((err) => {
        console.warn('Failed to resume AudioContext:', err);
      });
    }
    return audioCtx;
  } catch (e) {
    console.warn('Web Audio API is not supported or is restricted in this environment:', e);
    return null;
  }
}

// Pre-render a white noise buffer
function getNoiseBuffer(ctx: AudioContext): AudioBuffer | null {
  if (noiseBuffer) return noiseBuffer;
  try {
    const bufferSize = ctx.sampleRate * 2; // 2 seconds of noise
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    noiseBuffer = buffer;
    return noiseBuffer;
  } catch (e) {
    console.warn('Failed to create noise buffer:', e);
    return null;
  }
}

export function playWhoosh(volume = 0.5) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const noiseBufferObj = getNoiseBuffer(ctx);
    if (!noiseBufferObj) return;

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBufferObj;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 2.0;

    const gain = ctx.createGain();

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    
    // Whoosh sweeping filter and gain
    filter.frequency.setValueAtTime(300, now);
    filter.frequency.exponentialRampToValueAtTime(1000, now + 0.15);
    filter.frequency.exponentialRampToValueAtTime(400, now + 0.4);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.4 * volume, now + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);

    noise.start(now);
    noise.stop(now + 0.5);
  } catch (e) {
    console.error('Audio playWhoosh failed:', e);
  }
}

export function playKick(volume = 0.6) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const noiseBufferObj = getNoiseBuffer(ctx);
    if (!noiseBufferObj) return;

    const now = ctx.currentTime;

    // 1. Thump (Sub-bass impact)
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.12);

    oscGain.gain.setValueAtTime(volume, now);
    oscGain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);

    // 2. Leather smack (Noise slap)
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBufferObj;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(1000, now);
    noiseFilter.Q.value = 3;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.8 * volume, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.2);

    noise.start(now);
    noise.stop(now + 0.1);
  } catch (e) {
    console.error('Audio playKick failed:', e);
  }
}

export function playNet(volume = 0.6) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const noiseBufferObj = getNoiseBuffer(ctx);
    if (!noiseBufferObj) return;

    const now = ctx.currentTime;

    // Simulate rope rustling with rapid noise bursts
    for (let i = 0; i < 4; i++) {
      const delay = i * 0.05;
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBufferObj;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1200 - i * 150, now + delay);
      filter.Q.value = 1.5;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.5 * volume * (1 - i * 0.18), now + delay + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.18 - i * 0.02);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start(now + delay);
      noise.stop(now + delay + 0.25);
    }
  } catch (e) {
    console.error('Audio playNet failed:', e);
  }
}

export function playLanding(volume = 0.4) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const noiseBufferObj = getNoiseBuffer(ctx);
    if (!noiseBufferObj) return;

    const now = ctx.currentTime;

    // Low-frequency turf thud
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(80, now);
    osc.frequency.exponentialRampToValueAtTime(25, now + 0.2);

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

    osc.connect(gain);
    gain.connect(ctx.destination);

    // Muffled grass rustle
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBufferObj;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.3 * volume, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.22);

    noise.start(now);
    noise.stop(now + 0.18);
  } catch (e) {
    console.error('Audio playLanding failed:', e);
  }
}

export function playCheer(volume = 0.3) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const noiseBufferObj = getNoiseBuffer(ctx);
    if (!noiseBufferObj) return;

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBufferObj;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(600, ctx.currentTime);

    const gain = ctx.createGain();

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.001, now);
    // Crowd noise has slow build
    gain.gain.linearRampToValueAtTime(0.4 * volume, now + 0.4);
    gain.gain.exponentialRampToValueAtTime(0.3 * volume, now + 1.2);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2.5);

    noise.start(now);
    noise.stop(now + 2.6);
  } catch (e) {
    console.error('Audio playCheer failed:', e);
  }
}


