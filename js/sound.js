/* حِتّة — الصوت: مية وريح وعصافير وطرقة بناء. كله متولّد في الكود بـ WebAudio.
   مفيش ملفات صوت. © جمال أيمن ٢٠٢٦ */

let ac = null;
let master = null;
let waterGain = null;
let windGain = null;
let birdGain = null;
let muted = false;
let birdAt = 3;
let noiseBuffer = null;

function makeNoise(context, seconds = 2) {
  const buffer = context.createBuffer(1, context.sampleRate * seconds, context.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.2;
  }
  return buffer;
}

export function initSound() {
  if (ac) {
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ac = new AC();
  master = ac.createGain();
  master.gain.value = muted ? 0 : 0.9;
  master.connect(ac.destination);
  noiseBuffer = makeNoise(ac);

  // مية: نويز واطي مفلتر
  const water = ac.createBufferSource();
  water.buffer = noiseBuffer;
  water.loop = true;
  const waterFilter = ac.createBiquadFilter();
  waterFilter.type = 'lowpass';
  waterFilter.frequency.value = 620;
  waterGain = ac.createGain();
  waterGain.gain.value = 0.05;
  water.connect(waterFilter);
  waterFilter.connect(waterGain);
  waterGain.connect(master);
  water.start();

  // ريح: نويز أرفع شوية وبيموج
  const wind = ac.createBufferSource();
  wind.buffer = noiseBuffer;
  wind.loop = true;
  const windFilter = ac.createBiquadFilter();
  windFilter.type = 'bandpass';
  windFilter.frequency.value = 480;
  windFilter.Q.value = 0.7;
  windGain = ac.createGain();
  windGain.gain.value = 0.03;
  wind.connect(windFilter);
  windFilter.connect(windGain);
  windGain.connect(master);
  wind.start();

  const lfo = ac.createOscillator();
  const lfoGain = ac.createGain();
  lfo.frequency.value = 0.07;
  lfoGain.gain.value = 190;
  lfo.connect(lfoGain);
  lfoGain.connect(windFilter.frequency);
  lfo.start();

  birdGain = ac.createGain();
  birdGain.gain.value = 0.9;
  birdGain.connect(master);

  return ac;
}

export function setMuted(value) {
  muted = Boolean(value);
  if (master && ac) {
    master.gain.cancelScheduledValues(ac.currentTime);
    master.gain.setTargetAtTime(muted ? 0 : 0.9, ac.currentTime, 0.08);
  }
  return muted;
}

export function isMuted() {
  return muted;
}

/** طرقة قصيرة لما تحط بلاطة. */
export function buildThunk(pitch = 1) {
  if (!ac || muted) return;
  const now = ac.currentTime;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(220 * pitch, now);
  osc.frequency.exponentialRampToValueAtTime(120 * pitch, now + 0.11);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.09, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
  osc.connect(gain);
  gain.connect(master);
  osc.start(now);
  osc.stop(now + 0.2);
}

/** نغمة صغيرة أول ما ساكن يوصل: علامة إن البيت بقى فيه ناس. */
export function arriveChime() {
  if (!ac || muted) return;
  const now = ac.currentTime;
  [523.25, 783.99].forEach((freq, i) => {
    const at = now + i * 0.11;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, at);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.055, at + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.34);
    osc.connect(gain);
    gain.connect(master);
    osc.start(at);
    osc.stop(at + 0.36);
  });
}

/** نغمة تحوّل القرية: أربع نغمات دافية أول ما البير والسوق يبانوا. */
export function villageChime() {
  if (!ac || muted) return;
  const now = ac.currentTime;
  [392, 523.25, 659.25, 783.99].forEach((freq, i) => {
    const at = now + i * 0.13;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = i === 3 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, at);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.07, at + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.62);
    osc.connect(gain);
    gain.connect(master);
    osc.start(at);
    osc.stop(at + 0.66);
  });
}

function chirp() {
  const now = ac.currentTime;
  const base = 2100 + Math.random() * 1400;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(base, now);
  osc.frequency.exponentialRampToValueAtTime(base * (1.25 + Math.random() * 0.4), now + 0.06);
  osc.frequency.exponentialRampToValueAtTime(base * 0.85, now + 0.13);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.035, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
  osc.connect(gain);
  gain.connect(birdGain);
  osc.start(now);
  osc.stop(now + 0.18);
}

/** تنبيه كل كام ثانية: عصافير من وقت للتاني. */
export function tickSound(dt) {
  if (!ac || muted) return;
  birdAt -= dt;
  if (birdAt <= 0) {
    birdAt = 4 + Math.random() * 7;
    const n = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) setTimeout(chirp, i * (90 + Math.random() * 90));
  }
}
