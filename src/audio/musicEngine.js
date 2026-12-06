// Polyphonic Web Audio API Christmas Music Engine
// Plays warm Music Box / Celesta + Soft Strings + Sleigh Bells + Optional Fireplace Ambience

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Note helper: e.g. 'C5' -> 72
const NOTE_MAP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function n(name) {
  if (!name || name === '-') return null;
  const match = /^([A-G])([#b]?)(-?\d)$/.exec(name);
  if (!match) return null;
  let semi = NOTE_MAP[match[1]];
  if (match[2] === '#') semi += 1;
  if (match[2] === 'b') semi -= 1;
  const oct = parseInt(match[3], 10);
  return (oct + 1) * 12 + semi;
}

// Tracks: each event = [beatDuration, melodyNote(s), bass/chordNote(s), sleighBell]
export const CHRISTMAS_TRACKS = [
  {
    id: 'jingle-bells',
    title: 'Jingle Bells',
    subtitle: 'Rộn ràng & Tươi vui',
    bpm: 132,
    events: [
      // E E E - | E E E - | E G C D | E - - -
      [1, 'E5', ['C3', 'G3', 'E4'], true], [1, 'E5', null, false], [2, 'E5', null, true],
      [1, 'E5', ['C3', 'G3', 'E4'], true], [1, 'E5', null, false], [2, 'E5', null, true],
      [1, 'E5', ['C3', 'G3', 'C4'], true], [1, 'G5', null, false], [1.5, 'C5', ['G2', 'B3', 'D4'], true], [0.5, 'D5', null, false],
      [4, 'E5', ['C3', 'G3', 'C4', 'E4'], true],
      // F F F F | F E E E | E D D E | D - G -
      [1, 'F5', ['F3', 'A3', 'C4'], true], [1, 'F5', null, false], [1.5, 'F5', null, true], [0.5, 'F5', null, false],
      [1, 'F5', ['C3', 'G3', 'C4'], true], [1, 'E5', null, false], [1, 'E5', null, true], [0.5, 'E5', null, false], [0.5, 'E5', null, false],
      [1, 'E5', ['D3', 'F#3', 'A3'], true], [1, 'D5', null, false], [1, 'D5', null, true], [1, 'E5', null, false],
      [2, 'D5', ['G2', 'B3', 'D4'], true], [2, 'G5', ['G3', 'D4', 'F4'], true],
      // E E E - | E E E - | E G C D | E - - -
      [1, 'E5', ['C3', 'G3', 'E4'], true], [1, 'E5', null, false], [2, 'E5', null, true],
      [1, 'E5', ['C3', 'G3', 'E4'], true], [1, 'E5', null, false], [2, 'E5', null, true],
      [1, 'E5', ['C3', 'G3', 'C4'], true], [1, 'G5', null, false], [1.5, 'C5', null, true], [0.5, 'D5', null, false],
      [4, 'E5', ['C3', 'G3', 'C4', 'E4'], true],
      // F F F F | F E E E | G G F D | C - - -
      [1, 'F5', ['F3', 'A3', 'C4'], true], [1, 'F5', null, false], [1.5, 'F5', null, true], [0.5, 'F5', null, false],
      [1, 'F5', ['C3', 'G3', 'C4'], true], [1, 'E5', null, false], [1, 'E5', null, true], [0.5, 'E5', null, false], [0.5, 'E5', null, false],
      [1, 'G5', ['G2', 'B3', 'F4'], true], [1, 'G5', null, false], [1, 'F5', null, true], [1, 'D5', null, false],
      [4, 'C5', ['C3', 'G3', 'E4'], true],
    ],
  },
  {
    id: 'we-wish',
    title: 'We Wish You a Merry Christmas',
    subtitle: 'Ấm áp đêm Giáng Sinh',
    bpm: 126,
    events: [
      [1, 'D5', ['G3', 'B3', 'D4'], false],
      [1, 'G5', ['G3', 'B3', 'D4'], true], [0.5, 'G5', null, false], [0.5, 'A5', null, false], [0.5, 'G5', null, true], [0.5, 'F#5', null, false],
      [1, 'E5', ['C3', 'G3', 'E4'], true], [1, 'E5', null, false], [1, 'E5', null, true],
      [1, 'A5', ['A2', 'E3', 'C4'], true], [0.5, 'A5', null, false], [0.5, 'B5', null, false], [0.5, 'A5', null, true], [0.5, 'G5', null, false],
      [1, 'F#5', ['D3', 'A3', 'D4'], true], [1, 'D5', null, false], [1, 'D5', null, true],
      [1, 'B5', ['B2', 'F#3', 'D4'], true], [0.5, 'B5', null, false], [0.5, 'C6', null, false], [0.5, 'B5', null, true], [0.5, 'A5', null, false],
      [1, 'G5', ['E3', 'B3', 'E4'], true], [1, 'E5', null, false], [0.5, 'D5', null, true], [0.5, 'D5', null, false],
      [1, 'E5', ['C3', 'G3', 'E4'], true], [1, 'A5', ['D3', 'A3', 'F#4'], false], [1, 'F#5', null, true],
      [3, 'G5', ['G3', 'B3', 'D4'], true],
      // Good tidings we bring...
      [1, 'D5', null, false],
      [1, 'G5', ['G3', 'B3', 'D4'], true], [1, 'G5', null, false], [1, 'G5', null, true],
      [2, 'F#5', ['D3', 'A3', 'D4'], true], [1, 'F#5', null, false],
      [1, 'G5', ['E3', 'B3', 'E4'], true], [1, 'F#5', null, false], [1, 'E5', null, true],
      [3, 'D5', ['D3', 'A3', 'F#4'], true],
      [1, 'A5', ['D3', 'A3', 'C4'], true], [1, 'B5', null, false], [1, 'A5', null, true],
      [1, 'G5', ['G3', 'B3', 'D4'], true], [1, 'D6', null, false], [1, 'D5', null, true],
      [0.5, 'D5', ['C3', 'G3', 'E4'], false], [0.5, 'D5', null, false], [1, 'E5', null, true], [1, 'A5', ['D3', 'A3', 'F#4'], false], [1, 'F#5', null, true],
      [3, 'G5', ['G2', 'D3', 'B3', 'G4'], true],
    ],
  },
  {
    id: 'silent-night',
    title: 'Silent Night (Đêm Thánh Vô Cùng)',
    subtitle: 'Du dương & Sâu lắng',
    bpm: 78,
    events: [
      [1.5, 'G4', ['C3', 'G3', 'E4'], false], [0.5, 'A4', null, false], [1, 'G4', null, false],
      [3, 'E4', ['C3', 'G3', 'C4'], false],
      [1.5, 'G4', ['C3', 'G3', 'E4'], false], [0.5, 'A4', null, false], [1, 'G4', null, false],
      [3, 'E4', ['C3', 'G3', 'C4'], false],
      [2, 'D5', ['G2', 'D3', 'B3', 'F4'], false], [1, 'D5', null, false],
      [3, 'B4', ['G2', 'D3', 'B3'], false],
      [2, 'C5', ['C3', 'G3', 'E4'], false], [1, 'C5', null, false],
      [3, 'G4', ['C3', 'G3', 'E4'], false],
      [2, 'A4', ['F3', 'C4', 'A4'], false], [1, 'A4', null, false],
      [1.5, 'C5', ['F3', 'C4', 'A4'], false], [0.5, 'B4', null, false], [1, 'A4', null, false],
      [1.5, 'G4', ['C3', 'G3', 'E4'], false], [0.5, 'A4', null, false], [1, 'G4', null, false],
      [3, 'E4', ['C3', 'G3', 'C4'], false],
      [2, 'A4', ['F3', 'C4', 'A4'], false], [1, 'A4', null, false],
      [1.5, 'C5', ['F3', 'C4', 'A4'], false], [0.5, 'B4', null, false], [1, 'A4', null, false],
      [1.5, 'G4', ['C3', 'G3', 'E4'], false], [0.5, 'A4', null, false], [1, 'G4', null, false],
      [3, 'E4', ['C3', 'G3', 'C4'], false],
      [2, 'D5', ['G2', 'D3', 'B3', 'F4'], false], [1, 'D5', null, false],
      [1.5, 'F5', ['G2', 'D3', 'B3', 'F4'], false], [0.5, 'D5', null, false], [1, 'B4', null, false],
      [3, 'C5', ['C3', 'G3', 'E4'], false],
      [3, 'E5', ['C3', 'G3', 'C4', 'E4'], false],
      [1.5, 'C5', ['G2', 'G3', 'D4'], false], [0.5, 'G4', null, false], [1, 'E4', null, false],
      [1.5, 'G4', ['G2', 'D3', 'F4'], false], [0.5, 'F4', null, false], [1, 'D4', null, false],
      [4, 'C4', ['C3', 'G3', 'E4'], false],
    ],
  },
  {
    id: 'deck-the-halls',
    title: 'Deck the Halls',
    subtitle: 'Tưng bừng lễ hội',
    bpm: 126,
    events: [
      [1.5, 'C5', ['F3', 'A3', 'C4'], true], [0.5, 'Bb4', null, false], [1, 'A4', null, true], [1, 'G4', null, false],
      [1, 'F4', ['F3', 'A3', 'C4'], true], [1, 'G4', null, false], [1, 'A4', null, true], [1, 'F4', null, false],
      [0.5, 'G4', ['C3', 'G3', 'Bb3'], true], [0.5, 'A4', null, false], [0.5, 'Bb4', null, false], [0.5, 'G4', null, false], [1.5, 'A4', ['F3', 'C4'], true], [0.5, 'G4', null, false],
      [1, 'F4', ['C3', 'G3', 'Bb3'], true], [1, 'E4', null, false], [2, 'F4', ['F3', 'A3', 'C4'], true],
      [1.5, 'C5', ['F3', 'A3', 'C4'], true], [0.5, 'Bb4', null, false], [1, 'A4', null, true], [1, 'G4', null, false],
      [1, 'F4', ['F3', 'A3', 'C4'], true], [1, 'G4', null, false], [1, 'A4', null, true], [1, 'F4', null, false],
      [0.5, 'G4', ['C3', 'G3', 'Bb3'], true], [0.5, 'A4', null, false], [0.5, 'Bb4', null, false], [0.5, 'G4', null, false], [1.5, 'A4', ['F3', 'C4'], true], [0.5, 'G4', null, false],
      [1, 'F4', ['C3', 'G3', 'Bb3'], true], [1, 'E4', null, false], [2, 'F4', ['F3', 'A3', 'C4'], true],
      [1.5, 'G4', ['C3', 'G3', 'C4'], true], [0.5, 'A4', null, false], [1, 'Bb4', null, true], [1, 'G4', null, false],
      [1.5, 'A4', ['F3', 'C4', 'F4'], true], [0.5, 'Bb4', null, false], [1, 'C5', null, true], [1, 'G4', null, false],
      [0.5, 'A4', ['D3', 'A3', 'F4'], true], [0.5, 'B4', null, false], [1, 'C5', null, false], [0.5, 'D5', ['G3', 'B3', 'F4'], true], [0.5, 'E5', null, false], [1, 'F5', null, false],
      [1, 'E5', ['C3', 'G3', 'E4'], true], [1, 'D5', null, false], [2, 'C5', ['C3', 'G3', 'E4'], true],
      [1.5, 'C5', ['F3', 'A3', 'C4'], true], [0.5, 'Bb4', null, false], [1, 'A4', null, true], [1, 'G4', null, false],
      [1, 'F4', ['F3', 'A3', 'C4'], true], [1, 'G4', null, false], [1, 'A4', null, true], [1, 'F4', null, false],
      [0.5, 'D5', ['Bb2', 'F3', 'D4'], true], [0.5, 'D5', null, false], [0.5, 'D5', null, false], [0.5, 'D5', null, false], [1.5, 'C5', ['F3', 'A3', 'C4'], true], [0.5, 'Bb4', null, false],
      [1, 'A4', ['C3', 'G3', 'Bb3'], true], [1, 'G4', null, false], [2, 'F4', ['F3', 'A3', 'C4'], true],
    ],
  },
];

class ChristmasMusicEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.reverbNode = null;
    this.dryGain = null;
    this.wetGain = null;
    this.noiseBuffer = null;

    this.isPlaying = false;
    this.trackIndex = 0;
    this.eventIndex = 0;
    this.volume = 0.65;
    this.fireplaceOn = false;
    this.fireplaceNodes = null;

    this.timerId = null;
    this.nextNoteTime = 0;
    this.listeners = new Set();

    // Optional external/local audio element
    this.customAudio = null;
    this.customTrackName = null;
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit() {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }

  getState() {
    return {
      isPlaying: this.isPlaying,
      trackIndex: this.trackIndex,
      track: this.customTrackName
        ? { id: 'custom', title: this.customTrackName, subtitle: 'Nhạc của bạn' }
        : CHRISTMAS_TRACKS[this.trackIndex],
      volume: this.volume,
      fireplaceOn: this.fireplaceOn,
      hasCustomAudio: Boolean(this.customAudio),
    };
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.value = 0.72;

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = 0.36;

      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = this.createReverbImpulse(1.9, 2.8);

      this.dryGain.connect(compressor);
      this.wetGain.connect(this.reverbNode);
      this.reverbNode.connect(compressor);
      compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.noiseBuffer = this.createNoiseBuffer(2);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  createReverbImpulse(duration, decay) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = this.ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      }
    }
    return impulse;
  }

  createNoiseBuffer(seconds) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const buf = this.ctx.createBuffer(1, length, rate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  // Warm celesta / music box voice
  playCelesta(midi, startTime, durationSec, gainLevel = 0.28) {
    const freq = midiToFreq(midi);
    const noteGain = this.ctx.createGain();

    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, startTime);

    const osc2 = this.ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, startTime);
    const g2 = this.ctx.createGain();
    g2.gain.value = 0.14;

    const osc3 = this.ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 3, startTime);
    const g3 = this.ctx.createGain();
    g3.gain.value = 0.04;

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(gainLevel, startTime + 0.012);
    noteGain.gain.exponentialRampToValueAtTime(gainLevel * 0.35, startTime + 0.18);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(0.45, durationSec * 1.45));

    osc1.connect(noteGain);
    osc2.connect(g2);
    g2.connect(noteGain);
    osc3.connect(g3);
    g3.connect(noteGain);

    noteGain.connect(this.dryGain);
    noteGain.connect(this.wetGain);

    const stopTime = startTime + Math.max(0.5, durationSec * 1.5);
    osc1.start(startTime);
    osc2.start(startTime);
    osc3.start(startTime);
    osc1.stop(stopTime);
    osc2.stop(stopTime);
    osc3.stop(stopTime);
  }

  // Warm Christmas string/pad chord voice
  playPadChord(notes, startTime, durationSec) {
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(680, startTime);

    const chordGain = this.ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, startTime);
    chordGain.gain.linearRampToValueAtTime(0.11, startTime + 0.12);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec * 1.35);

    filter.connect(chordGain);
    chordGain.connect(this.dryGain);
    chordGain.connect(this.wetGain);

    notes.forEach((name) => {
      const midi = n(name);
      if (!midi) return;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(midiToFreq(midi), startTime);
      osc.connect(filter);
      osc.start(startTime);
      osc.stop(startTime + durationSec * 1.4);
    });
  }

  // Gentle sleigh bell jingle
  playSleighBell(startTime) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 6800;
    filter.Q.value = 3.5;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(0.035, startTime + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.14);

    src.connect(filter);
    filter.connect(g);
    g.connect(this.dryGain);
    g.connect(this.wetGain);

    src.start(startTime);
    src.stop(startTime + 0.16);
  }

  scheduleLoop() {
    if (!this.isPlaying || this.customAudio) return;
    const track = CHRISTMAS_TRACKS[this.trackIndex];
    const secPerBeat = 60 / track.bpm;

    while (this.nextNoteTime < this.ctx.currentTime + 0.25) {
      const ev = track.events[this.eventIndex];
      const [beats, mel, chord, sleigh] = ev;
      const dur = beats * secPerBeat;

      const midi = n(mel);
      if (midi) {
        this.playCelesta(midi, this.nextNoteTime, dur, 0.26);
      }
      if (chord) {
        this.playPadChord(chord, this.nextNoteTime, Math.max(0.8, dur * 1.8));
      }
      if (sleigh) {
        this.playSleighBell(this.nextNoteTime);
      }

      this.nextNoteTime += dur;
      this.eventIndex = (this.eventIndex + 1) % track.events.length;
    }

    this.timerId = window.setTimeout(() => this.scheduleLoop(), 60);
  }

  play() {
    this.ensureContext();
    if (this.customAudio) {
      this.customAudio.volume = this.volume;
      this.customAudio.play().catch(() => {});
      this.isPlaying = true;
      this.emit();
      return;
    }

    if (this.isPlaying) return;
    this.isPlaying = true;
    this.nextNoteTime = this.ctx.currentTime + 0.05;
    this.scheduleLoop();
    this.emit();
  }

  pause() {
    this.isPlaying = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.customAudio) {
      this.customAudio.pause();
    }
    this.emit();
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  selectTrack(index) {
    if (this.customAudio) {
      this.customAudio.pause();
      URL.revokeObjectURL(this.customAudio.src);
      this.customAudio = null;
      this.customTrackName = null;
    }
    this.trackIndex = ((index % CHRISTMAS_TRACKS.length) + CHRISTMAS_TRACKS.length) % CHRISTMAS_TRACKS.length;
    this.eventIndex = 0;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.isPlaying) {
      this.ensureContext();
      this.nextNoteTime = this.ctx.currentTime + 0.05;
      this.scheduleLoop();
    } else {
      this.play();
    }
    this.emit();
  }

  nextTrack() {
    this.selectTrack(this.trackIndex + 1);
  }

  prevTrack() {
    this.selectTrack(this.trackIndex - 1);
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.03);
    }
    if (this.customAudio) {
      this.customAudio.volume = this.volume;
    }
    this.emit();
  }

  loadCustomFile(file) {
    if (!file) return;
    this.pause();
    if (this.customAudio) {
      URL.revokeObjectURL(this.customAudio.src);
    }
    const url = URL.createObjectURL(file);
    const audio = new Audio(url);
    audio.loop = true;
    audio.volume = this.volume;
    this.customAudio = audio;
    this.customTrackName = file.name.replace(/\.[^/.]+$/, '');
    this.play();
  }

  toggleFireplace() {
    this.ensureContext();
    if (this.fireplaceOn) {
      if (this.fireplaceNodes) {
        try {
          this.fireplaceNodes.src.stop();
          clearInterval(this.fireplaceNodes.crackleTimer);
        } catch {
          // ignore
        }
        this.fireplaceNodes = null;
      }
      this.fireplaceOn = false;
      this.emit();
      return;
    }

    // Warm low fire rumble
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 180;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.16;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start();

    // Subtle wood crackles
    const crackleTimer = window.setInterval(() => {
      if (!this.fireplaceOn || !this.ctx) return;
      if (Math.random() > 0.45) return;
      const t = this.ctx.currentTime;
      const pop = this.ctx.createBufferSource();
      pop.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1800 + Math.random() * 2400;
      bp.Q.value = 2;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.03 + Math.random() * 0.04, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
      pop.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain);
      pop.start(t);
      pop.stop(t + 0.04);
    }, 180);

    this.fireplaceNodes = { src, crackleTimer };
    this.fireplaceOn = true;
    this.emit();
  }

  // Festive chime when hanging a wish or opening an ornament
  playSparkleChime() {
    this.ensureContext();
    const now = this.ctx.currentTime;
    const notes = ['C5', 'E5', 'G5', 'B5', 'C6'];
    notes.forEach((name, idx) => {
      const midi = n(name);
      if (midi) {
        this.playCelesta(midi, now + idx * 0.065, 0.5, 0.16);
      }
    });
  }
}

export const musicEngine = new ChristmasMusicEngine();
