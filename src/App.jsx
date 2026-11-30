import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import avatarLogo from './assets/avatar-logo.jpg';
import {
  ProjectLivePreview,
  ProjectRepoViewer,
  ProjectScreenshotCarousel,
  ProjectComparisonTable,
  ProjectKaggleViewer,
  LatestReleaseDownloadButton
} from './ProjectDemos';
import {
  BrainCircuit,
  RefreshCw,
  CheckCircle2,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Download,
  Smartphone,
  Menu,
  X,
  Copy,
  Check,
  ShieldCheck,
  ChevronDown,
  ChevronRight,
  Volume2,
  VolumeX,
  Terminal,
  Wind,
  Clock,
  Layers,
  Globe,
  BookOpen
} from 'lucide-react';

// ============================================================================
// GENTLE WEB AUDIO CHIME & NATURE SYNTHESIZER ENGINE
// ============================================================================

function playSereneChime(enabled = true, variant = 'spark') {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const notes =
      variant === 'chime'
        ? [523.25, 659.25, 783.99, 1046.5] // C5, E5, G5, C6
        : variant === 'breeze'
        ? [440.0, 554.37, 659.25] // A4, C#5, E5
        : [587.33, 880.0]; // D5, A5

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.038, now + idx * 0.08 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.45);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.48);
    });
  } catch (e) {
    // Ignore audio context restriction errors silently
  }
}

// Soft, organic wind-rustle / gentle breeze sound effect (Web Audio filtered noise)
function playWindGustSound(enabled = true) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const duration = 1.65;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Soft pink-ish filtered noise for natural leaf rustle
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.04 * white) / 1.04;
      data[i] = lastOut * 2.4;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(1.3, now);
    filter.frequency.setValueAtTime(320, now);
    filter.frequency.exponentialRampToValueAtTime(760, now + 0.45);
    filter.frequency.exponentialRampToValueAtTime(260, now + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.052, now + 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
    noise.stop(now + duration + 0.05);
  } catch (e) {
    // Ignore audio context restriction errors silently
  }
}

// Bespoke Web Audio API Nature & Creature Sound Synthesizer
function playCreatureSound(enabled = true, soundType = 'bird') {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (soundType === 'bird' || soundType === 'mejiro') {
      // Cheerful multi-note melodic songbird chirp & frequency glide
      const phrases =
        soundType === 'mejiro'
          ? [
              { f1: 1760, f2: 2637, t: 0, d: 0.09 },
              { f1: 2093, f2: 3135, t: 0.11, d: 0.11 },
              { f1: 2637, f2: 2349, t: 0.24, d: 0.14 }
            ]
          : [
              { f1: 1600, f2: 2450, t: 0, d: 0.085 },
              { f1: 2100, f2: 2950, t: 0.1, d: 0.09 },
              { f1: 1950, f2: 2700, t: 0.21, d: 0.13 }
            ];

      phrases.forEach((p) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(p.f1, now + p.t);
        osc.frequency.exponentialRampToValueAtTime(p.f2, now + p.t + p.d * 0.75);
        osc.frequency.exponentialRampToValueAtTime(p.f1 * 1.1, now + p.t + p.d);

        gain.gain.setValueAtTime(0.0001, now + p.t);
        gain.gain.exponentialRampToValueAtTime(0.048, now + p.t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + p.t + p.d);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + p.t);
        osc.stop(now + p.t + p.d + 0.02);
      });
    } else if (soundType === 'bat') {
      // Cute nocturnal sonar squeak-ping with harmonic echo
      const pings = [
        { fStart: 3200, fEnd: 1350, t: 0, amp: 0.045 },
        { fStart: 3500, fEnd: 1500, t: 0.09, amp: 0.032 },
        { fStart: 2800, fEnd: 1200, t: 0.19, amp: 0.02 }
      ];
      pings.forEach((p) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(p.fStart, now + p.t);
        osc.frequency.exponentialRampToValueAtTime(p.fEnd, now + p.t + 0.075);

        gain.gain.setValueAtTime(0.0001, now + p.t);
        gain.gain.exponentialRampToValueAtTime(p.amp, now + p.t + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + p.t + 0.08);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + p.t);
        osc.stop(now + p.t + 0.09);
      });
    } else if (soundType === 'owl') {
      // Warm wooden flute "Hoo... hoo-hoo" nocturnal owl call
      const hoots = [
        { f1: 392, f2: 370, t: 0, d: 0.34 },
        { f1: 392, f2: 380, t: 0.44, d: 0.16 },
        { f1: 370, f2: 330, t: 0.64, d: 0.42 }
      ];
      hoots.forEach((h) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(h.f1, now + h.t);
        osc.frequency.exponentialRampToValueAtTime(h.f2, now + h.t + h.d);

        gain.gain.setValueAtTime(0.0001, now + h.t);
        gain.gain.exponentialRampToValueAtTime(0.055, now + h.t + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + h.t + h.d);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + h.t);
        osc.stop(now + h.t + h.d + 0.02);
      });
    } else if (soundType === 'butterfly') {
      // Crystalline harp / wind-chime upward sparkle arpeggio
      const notes = [659.25, 783.99, 987.77, 1318.51, 1567.98];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.055);

        gain.gain.setValueAtTime(0.0001, now + i * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.032, now + i * 0.055 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 0.38);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.055);
        osc.stop(now + i * 0.055 + 0.4);
      });
    } else if (soundType === 'dragonfly') {
      // Warm bamboo marimba / golden hour resonant chime
      const notes = [440, 554.37, 659.25, 880];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.065);

        gain.gain.setValueAtTime(0.0001, now + i * 0.065);
        gain.gain.exponentialRampToValueAtTime(0.04, now + i * 0.065 + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.065 + 0.32);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.065);
        osc.stop(now + i * 0.065 + 0.35);
      });
    } else if (soundType === 'moth') {
      // Dreamy twilight celesta / kalimba bell chord
      const notes = [523.25, 659.25, 987.77, 1174.66];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.09);

        gain.gain.setValueAtTime(0.0001, now + i * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.036, now + i * 0.09 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.55);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.09);
        osc.stop(now + i * 0.09 + 0.58);
      });
    } else if (soundType === 'sun') {
      // Warm harmonic sun chord
      const chord = [261.63, 329.63, 392.0, 523.25, 659.25];
      chord.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.04);

        gain.gain.setValueAtTime(0.0001, now + i * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.025, now + i * 0.04 + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.04 + 0.75);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.04);
        osc.stop(now + i * 0.04 + 0.78);
      });
    }
  } catch (e) {
    // Ignore audio context restriction errors silently
  }
}

// ============================================================================
// 6 ATMOSPHERIC MOOD PALETTES (WITH BESPOKE ECOSYSTEM & CREATURE METADATA)
// ============================================================================

const MOOD_THEMES = {
  matcha: {
    id: 'matcha',
    label: 'Morning Matcha',
    timeRangeLabel: '05:00 - 10:59',
    periodName: 'Crisp Morning Dew',
    tagline: 'Fresh dew-kissed sage, morning sun & songbirds',
    ecosystemBadge: '☀ Morning Sun & Songbirds',
    creatureType: 'bird',
    creatureName: 'Morning Songbird',
    creatureEmoji: '',
    creaturePrompt: 'Click songbird to chirp ',
    isDark: false,
    skyMode: 'morning',
    swatch: '#4E7D63',
    bgPrimary: '#F9F7F2',
    bgSecondary: '#EFF3EC',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    border: '#E2E6DD',
    textPrimary: '#24302B',
    textMuted: '#637069',
    accentPrimary: '#4E7D63',
    accentPrimarySoft: '#DCE9E1',
    accentSecondary: '#E08A63',
    accentSecondarySoft: '#FCECE4',
    accentTertiary: '#5E92B8',
    accentTertiarySoft: '#E3EEF7',
    leafColors: ['#5F8D75', '#78A88E', '#8FB996', '#4E7D63', '#A3C9A8'],
    windRibbonColor: 'rgba(78, 125, 99, 0.11)',
    treePalette: {
      trunk: '#8F847C',
      barkDetail: '#70665F',
      foliageBack: '#BED7C8',
      foliageMid: '#8BB89D',
      foliageFront: '#5D8E72',
      leafVein: 'rgba(255, 255, 255, 0.34)',
      flower: '#FCECE4',
      flowerCenter: '#E6B472',
      flowerOpacity: 0.78,
      backdropOpacity: 0.22
    }
  },
  sunlit: {
    id: 'sunlit',
    label: 'Sunlit Botanical',
    timeRangeLabel: '11:00 - 15:29',
    periodName: 'Warm Midday Sunshine',
    tagline: 'Sun-warmed linen, bright meadow foliage & butterflies',
    ecosystemBadge: 'Midday Sun, Butterflies & Marigolds',
    creatureType: 'butterfly',
    creatureName: 'Swallowtail Butterfly',
    creatureEmoji: '',
    creaturePrompt: 'Click butterfly for harp chime',
    isDark: false,
    skyMode: 'day',
    swatch: '#D99426',
    bgPrimary: '#FDFBF2',
    bgSecondary: '#F5EED8',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    border: '#E8DFC2',
    textPrimary: '#2D2B22',
    textMuted: '#6D6856',
    accentPrimary: '#2D7A53',
    accentPrimarySoft: '#DCF0E2',
    accentSecondary: '#D98C21',
    accentSecondarySoft: '#FDF0CE',
    accentTertiary: '#4F8EB8',
    accentTertiarySoft: '#E2EFF8',
    leafColors: ['#4FA372', '#7BC47E', '#C9B346', '#3C8763', '#96CE86'],
    windRibbonColor: 'rgba(217, 140, 33, 0.13)',
    treePalette: {
      trunk: '#8E7D6A',
      barkDetail: '#6F5F4E',
      foliageBack: '#CBE5BA',
      foliageMid: '#8AC47E',
      foliageFront: '#468C5F',
      leafVein: 'rgba(255, 255, 255, 0.4)',
      flower: '#FDE68A',
      flowerCenter: '#D97706',
      flowerOpacity: 0.9,
      backdropOpacity: 0.25
    }
  },
  golden: {
    id: 'golden',
    label: 'Golden Hour Peach',
    timeRangeLabel: '15:30 - 18:29',
    periodName: 'Golden Hour Glow',
    tagline: 'Amber sunset orb, autumn leaves & darting dragonflies',
    ecosystemBadge: ' Amber Sun & Dragonflies',
    creatureType: 'dragonfly',
    creatureName: 'Amber Dragonfly',
    creatureEmoji: '',
    creaturePrompt: 'Click dragonfly for bamboo chime',
    isDark: false,
    skyMode: 'golden',
    swatch: '#D97757',
    bgPrimary: '#FDF8F3',
    bgSecondary: '#F9EFE6',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    border: '#ECE0D5',
    textPrimary: '#342B27',
    textMuted: '#786A63',
    accentPrimary: '#D97757',
    accentPrimarySoft: '#FBE5DC',
    accentSecondary: '#5B8C75',
    accentSecondarySoft: '#DFEDE6',
    accentTertiary: '#D99B4E',
    accentTertiarySoft: '#FBF0DF',
    leafColors: ['#5B8C75', '#D97757', '#E09F5A', '#68997A', '#C86D51'],
    windRibbonColor: 'rgba(217, 119, 87, 0.11)',
    treePalette: {
      trunk: '#8A766B',
      barkDetail: '#6E5B51',
      foliageBack: '#DFC5A7',
      foliageMid: '#C09F75',
      foliageFront: '#73916E',
      leafVein: 'rgba(255, 255, 255, 0.3)',
      flower: '#F5B89B',
      flowerCenter: '#E59A4E',
      flowerOpacity: 0.88,
      backdropOpacity: 0.2
    }
  },
  twilight: {
    id: 'twilight',
    label: 'Twilight Lavender & Mist',
    timeRangeLabel: '18:30 - 20:59',
    periodName: 'Serene Blue-Hour Dusk',
    tagline: 'Coastal slate blue, crescent dusk & pastel luna moths',
    ecosystemBadge: ' Dusk Moths & Mist Motes',
    creatureType: 'moth',
    creatureName: 'Twilight Luna Moth',
    creatureEmoji: '',
    creaturePrompt: 'Click luna moth for celesta bell',
    isDark: false,
    skyMode: 'twilight',
    swatch: '#5B7FA6',
    bgPrimary: '#F6F6FA',
    bgSecondary: '#ECEEF6',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    border: '#DFE3EE',
    textPrimary: '#262F3D',
    textMuted: '#667285',
    accentPrimary: '#5B7FA6',
    accentPrimarySoft: '#E1EAF4',
    accentSecondary: '#5E9685',
    accentSecondarySoft: '#DFF0EB',
    accentTertiary: '#C98474',
    accentTertiarySoft: '#F9E8E4',
    leafColors: ['#5E9685', '#74AA99', '#82B09A', '#6B9AC4', '#8FC1B2'],
    windRibbonColor: 'rgba(91, 127, 166, 0.12)',
    treePalette: {
      trunk: '#84818B',
      barkDetail: '#676470',
      foliageBack: '#BDD4CE',
      foliageMid: '#94BAB2',
      foliageFront: '#6A9790',
      leafVein: 'rgba(255, 255, 255, 0.32)',
      flower: '#D8D2F0',
      flowerCenter: '#E8C78B',
      flowerOpacity: 0.92,
      backdropOpacity: 0.2
    }
  },
  starlit: {
    id: 'starlit',
    label: 'Starlit Moss',
    timeRangeLabel: '21:00 - 04:59',
    periodName: 'Cozy Nocturnal Sanctuary',
    tagline: 'Velvety moss-slate, fireflies, night bats & perched owl',
    ecosystemBadge: ' Night Bats, Owl & Fireflies',
    creatureType: 'bat',
    creatureName: 'Nocturnal Pipistrelle Bat',
    creatureEmoji: '',
    creaturePrompt: 'Click bat for sonar squeak-ping ((•))',
    isDark: true,
    skyMode: 'night',
    swatch: '#7FA990',
    bgPrimary: '#17211E',
    bgSecondary: '#1E2B27',
    surface: '#23312D',
    surfaceElevated: '#2A3B36',
    border: '#324640',
    textPrimary: '#ECF3EF',
    textMuted: '#A3B8AE',
    accentPrimary: '#7FA990',
    accentPrimarySoft: '#2C4239',
    accentSecondary: '#E2B86B',
    accentSecondarySoft: '#3B3728',
    accentTertiary: '#7CA8C9',
    accentTertiarySoft: '#263B4A',
    leafColors: ['#7FA990', '#5E8C73', '#49735C', '#96C0A6', '#67947A'],
    windRibbonColor: 'rgba(127, 169, 144, 0.14)',
    treePalette: {
      trunk: '#4A5550',
      barkDetail: '#343D39',
      foliageBack: '#354F44',
      foliageMid: '#4C705F',
      foliageFront: '#6B967F',
      leafVein: 'rgba(236, 243, 239, 0.22)',
      flower: '#E9DFB8',
      flowerCenter: '#E2B86B',
      flowerOpacity: 0.58,
      backdropOpacity: 0.16
    }
  },
  sakura: {
    id: 'sakura',
    label: 'Sakura & Spring Tea',
    timeRangeLabel: 'Seasonal / Bonus',
    periodName: 'Blossom & Fresh Sprout',
    tagline: 'Floating cherry blossoms, tea leaves & Mejiro spring birds',
    ecosystemBadge: ' Cherry Blossoms & Mejiro Birds',
    creatureType: 'mejiro',
    creatureName: 'Sakura Mejiro Bird',
    creatureEmoji: '',
    creaturePrompt: 'Click Mejiro bird for spring song',
    isDark: false,
    skyMode: 'spring',
    swatch: '#D47488',
    bgPrimary: '#FCF9F8',
    bgSecondary: '#F7EFEF',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    border: '#EDE1E2',
    textPrimary: '#362A2D',
    textMuted: '#78676B',
    accentPrimary: '#C87A88',
    accentPrimarySoft: '#F9E6EA',
    accentSecondary: '#5D9178',
    accentSecondarySoft: '#E0EFE8',
    accentTertiary: '#D49A6A',
    accentTertiarySoft: '#FBF0E6',
    leafColors: ['#5D9178', '#79AD92', '#90BF9E', '#6EA17D', '#84B596'],
    sakuraColors: ['#F4A2B8', '#FFB7C5', '#E8889E', '#FFD1DC', '#F7CAD0'],
    windRibbonColor: 'rgba(200, 122, 136, 0.13)',
    treePalette: {
      trunk: '#8D7D7B',
      barkDetail: '#70615F',
      foliageBack: '#BBD6C4',
      foliageMid: '#88B69B',
      foliageFront: '#5D9178',
      leafVein: 'rgba(255, 255, 255, 0.34)',
      flower: '#F9B4C4',
      flowerCenter: '#F6D38A',
      flowerOpacity: 1,
      backdropOpacity: 0.24
    }
  }
};

// Helper to map an hour (0 - 23.99) to the ideal mood key
function getMoodKeyForHour(hourFloat) {
  if (hourFloat >= 5 && hourFloat < 11) return 'matcha';
  if (hourFloat >= 11 && hourFloat < 15.5) return 'sunlit';
  if (hourFloat >= 15.5 && hourFloat < 18.5) return 'golden';
  if (hourFloat >= 18.5 && hourFloat < 21) return 'twilight';
  return 'starlit';
}

// Helper to get season name & botanical greeting from month (0-11)
function getSeasonMetadata(dateObj) {
  const month = dateObj.getMonth(); // 0 = Jan, 9 = Oct
  if (month >= 2 && month <= 4) {
    return { season: 'Spring', emoji: '', note: 'Fresh spring breeze' };
  }
  if (month >= 5 && month <= 7) {
    return { season: 'Monsoon & Summer', emoji: '', note: 'Lush green canopy' };
  }
  if (month >= 8 && month <= 10) {
    return { season: 'Autumn', emoji: '', note: 'Crisp October zephyr' };
  }
  return { season: 'Winter', emoji: '☀', note: 'Serene winter sun' };
}

function formatHourMinuteFromFloat(hourFloat) {
  const totalMinutes = Math.floor(hourFloat * 60);
  const h24 = Math.floor(totalMinutes / 60) % 24;
  const mins = totalMinutes % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${mins.toString().padStart(2, '0')} ${period}`;
}

const SMOOTH_SPRING = { type: 'spring', stiffness: 260, damping: 26 };
const GENTLE_SPRING = { type: 'spring', stiffness: 180, damping: 24 };

// ============================================================================
// TREE CANOPY COORDINATE HELPER (BOUNDING-BOX RELATIVE SPAWNING)
// ============================================================================

const CANOPY_ZONES = [
  { xMin: 0.2, xMax: 0.56, yMin: 0.17, yMax: 0.31 }, // crown
  { xMin: 0.36, xMax: 0.72, yMin: 0.33, yMax: 0.49 }, // mid-right
  { xMin: 0.34, xMax: 0.68, yMin: 0.52, yMax: 0.66 } // low-right
];

function getTreeCanopyOrigin(treeRef, width, height) {
  const el = treeRef?.current;
  if (el) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const zone = CANOPY_ZONES[Math.floor(Math.random() * CANOPY_ZONES.length)];
      return {
        x: rect.left + rect.width * (zone.xMin + Math.random() * (zone.xMax - zone.xMin)),
        y: rect.top + rect.height * (zone.yMin + Math.random() * (zone.yMax - zone.yMin))
      };
    }
  }
  return {
    x: 16 + Math.random() * 44,
    y: height * (0.16 + Math.random() * 0.36)
  };
}

// ============================================================================
// SUBLIME 60FPS CALM BREEZE, SAKURA BLOSSOMS & ATMOSPHERIC SKY CANVAS
// ============================================================================

const CalmBreezeCanvas = ({
  theme,
  breezeMode,
  gustNonce,
  pageRoamActive,
  treeRef,
  reducedMotion
}) => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999, vx: 0, vy: 0, lastX: -9999, lastY: -9999 });
  const gustImpulseRef = useRef(0);
  const pendingGustSpawnRef = useRef(0);
  const pageRoamRef = useRef(pageRoamActive);

  useEffect(() => {
    pageRoamRef.current = pageRoamActive;
  }, [pageRoamActive]);

  useEffect(() => {
    if (!gustNonce || breezeMode === 'still' || reducedMotion) return;
    gustImpulseRef.current = 1.0;
    pendingGustSpawnRef.current = Math.min(pendingGustSpawnRef.current + 8, 16);
  }, [gustNonce, breezeMode, reducedMotion]);

  useEffect(() => {
    if (breezeMode === 'still' || reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      const m = mouseRef.current;
      if (m.lastX !== -9999) {
        m.vx = (e.clientX - m.lastX) * 0.35;
        m.vy = (e.clientY - m.lastY) * 0.35;
      }
      m.x = e.clientX;
      m.y = e.clientY;
      m.lastX = e.clientX;
      m.lastY = e.clientY;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const isZephyr = breezeMode === 'zephyr';
    const speedMultiplier = isZephyr ? 1.32 : 0.85;
    const leafPalette = theme.leafColors || ['#5F8D75', '#78A88E', '#8FB996'];
    const sakuraPalette = theme.sakuraColors || ['#FFB7C5', '#F4A2B8', '#FFD1DC'];
    const blossomColor = theme.treePalette?.flower || '#F9B4C4';

    const isSakura = theme.id === 'sakura';
    const isNight = theme.id === 'starlit';
    const isTwilight = theme.id === 'twilight';
    const isSunlit = theme.id === 'sunlit';
    const isMorning = theme.id === 'matcha';

    const totalBotanicalCount = isZephyr ? 8 : 5;

    const createCanopyParticle = (idx, isBurst = false, initialDrift = 0) => {
      const depth = 0.55 + Math.random() * 0.55;
      const isPetal = isSakura
        ? idx % 3 !== 0
        : idx % 3 === 0 && (theme.treePalette?.flowerOpacity ?? 0.8) > 0.6;
      const kind = isPetal ? 'sakura_petal' : 'leaf';
      const color = isPetal
        ? isSakura
          ? sakuraPalette[idx % sakuraPalette.length]
          : blossomColor
        : leafPalette[idx % leafPalette.length];
      const origin = getTreeCanopyOrigin(treeRef, width, height);

      return {
        id: `${Date.now()}-${idx}-${Math.random()}`,
        kind,
        isBurst,
        x: origin.x + (isBurst ? initialDrift : Math.random() * 18),
        y: Math.min(height - 30, origin.y + initialDrift * 0.2),
        vx: isBurst
          ? (1.1 + Math.random() * 0.85) * depth * speedMultiplier
          : (0.08 + Math.random() * 0.14) * depth * speedMultiplier,
        vy: isBurst
          ? (kind === 'sakura_petal' ? 0.18 : 0.12) + Math.random() * 0.24
          : (0.28 + Math.random() * 0.24) * depth * speedMultiplier,
        size:
          (kind === 'sakura_petal' ? 7.5 + Math.random() * 5 : 9 + Math.random() * 6.5) *
          depth,
        color,
        angle: Math.random() * Math.PI * 2,
        angularSpeed: (Math.random() - 0.5) * (kind === 'sakura_petal' ? 0.02 : 0.012),
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.014 + Math.random() * 0.014,
        tumblePhase: Math.random() * Math.PI * 2,
        tumbleSpeed: 0.016 + Math.random() * 0.018,
        depth,
        opacity: theme.isDark
          ? 0.3 + depth * 0.2
          : kind === 'sakura_petal'
          ? 0.52 + depth * 0.22
          : 0.36 + depth * 0.24
      };
    };

    // By default, seed gentle falling leaves right around the tree canopy
    let particles = Array.from({ length: totalBotanicalCount }, (_, i) => {
      const p = createCanopyParticle(i, false, 0);
      p.y = p.y + (i / totalBotanicalCount) * 140;
      return p;
    });

    // Ambient luminous motes (reduced for a cleaner, calmer backdrop)
    const moteCount = isNight ? 5 : isTwilight || isMorning || isSunlit ? 3 : 2;
    const motes = Array.from({ length: moteCount }, (_, i) => ({
      id: i,
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.3) * 0.35 * speedMultiplier,
      vy: (Math.random() - 0.55) * 0.28 * speedMultiplier,
      radius: isNight ? 1.8 + Math.random() * 2.2 : 1.4 + Math.random() * 1.8,
      pulsePhase: Math.random() * Math.PI * 2,
      pulseSpeed: 0.025 + Math.random() * 0.03,
      color: isNight
        ? i % 3 === 0
          ? '#A8E6CF'
          : '#E2B86B'
        : isMorning
        ? '#FFFFFF'
        : isSunlit
        ? '#F6BD60'
        : isSakura
        ? '#FFD1DC'
        : '#C5D8F0'
    }));

    // Subtle twinkling stars for Starlit Moss & Twilight modes
    const stars =
      isNight || isTwilight
        ? Array.from({ length: isNight ? 14 : 6 }, (_, i) => ({
            x: Math.random() * width,
            y: Math.random() * (height * 0.55),
            r: 0.8 + Math.random() * 1.4,
            phase: Math.random() * Math.PI * 2,
            speed: 0.015 + Math.random() * 0.025
          }))
        : [];

    // Subtle wind current ribbons flowing across the screen
    const ribbons = Array.from({ length: 2 }, (_, i) => ({
      id: i,
      yBase: height * (0.24 + i * 0.36),
      phase: i * 2.1,
      speed: (0.006 + i * 0.002) * speedMultiplier,
      amplitude: 20 + i * 8
    }));

    let time = 0;

    // Draw an organic green leaf
    const drawLeaf = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);

      const rollScaleY = 0.48 + 0.52 * Math.sin(p.tumblePhase);
      const pitchAngle = p.angle + Math.sin(p.swayPhase) * 0.38;

      ctx.rotate(pitchAngle);
      ctx.scale(1, rollScaleY);
      ctx.globalAlpha = p.opacity;

      const s = p.size;

      ctx.beginPath();
      ctx.moveTo(-s, 0);
      ctx.bezierCurveTo(-s * 0.4, -s * 0.68, s * 0.45, -s * 0.58, s, 0);
      ctx.bezierCurveTo(s * 0.45, s * 0.58, -s * 0.4, s * 0.68, -s, 0);
      ctx.closePath();

      ctx.fillStyle = p.color;
      ctx.fill();

      // Delicate stem & midrib vein
      ctx.beginPath();
      ctx.moveTo(-s * 1.22, s * 0.06);
      ctx.quadraticCurveTo(-s * 0.2, 0, s * 0.78, 0);
      ctx.strokeStyle = theme.isDark
        ? 'rgba(255, 255, 255, 0.28)'
        : 'rgba(36, 48, 43, 0.22)';
      ctx.lineWidth = 1.05;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.restore();
    };

    // Draw a notched Japanese cherry blossom petal (Sakura)
    const drawSakuraPetal = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);

      const rollScaleY = 0.52 + 0.48 * Math.cos(p.tumblePhase);
      const pitchAngle = p.angle + Math.sin(p.swayPhase) * 0.45;

      ctx.rotate(pitchAngle);
      ctx.scale(1, rollScaleY);
      ctx.globalAlpha = p.opacity;

      const s = p.size;

      // Authentic sakura petal silhouette with characteristic V-notch at tip
      ctx.beginPath();
      ctx.moveTo(-s * 0.85, 0); // tapered base
      ctx.bezierCurveTo(-s * 0.45, -s * 0.75, s * 0.5, -s * 0.78, s * 0.92, -s * 0.24);
      ctx.lineTo(s * 0.62, 0); // characteristic sakura notch inward
      ctx.lineTo(s * 0.92, s * 0.24);
      ctx.bezierCurveTo(s * 0.5, s * 0.78, -s * 0.45, s * 0.75, -s * 0.85, 0);
      ctx.closePath();

      ctx.fillStyle = p.color;
      ctx.fill();

      // Subtle blush gradient center line
      ctx.beginPath();
      ctx.moveTo(-s * 0.65, 0);
      ctx.lineTo(s * 0.35, 0);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.lineWidth = 0.9;
      ctx.stroke();

      ctx.restore();
    };

    const render = () => {
      time += 0.015 * speedMultiplier;
      ctx.clearRect(0, 0, width, height);

      mouseRef.current.vx *= 0.92;
      mouseRef.current.vy *= 0.92;

      const gust =
        Math.sin(time * 0.75) * 0.32 +
        Math.cos(time * 0.32) * 0.18 +
        gustImpulseRef.current * 1.45;
      gustImpulseRef.current *= 0.985;
      if (gustImpulseRef.current < 0.01) gustImpulseRef.current = 0;

      // Spawn burst leaves/petals from the tree canopy when user triggers a breeze gust
      if (pendingGustSpawnRef.current > 0) {
        const count = pendingGustSpawnRef.current;
        pendingGustSpawnRef.current = 0;
        for (let b = 0; b < count; b++) {
          if (particles.length < 28) {
            particles.push(createCanopyParticle(b, true, Math.random() * 14));
          }
        }
      }

      // 0. Render twinkling background stars in Starlit & Twilight modes
      if (stars.length > 0) {
        stars.forEach((st) => {
          st.phase += st.speed;
          const alpha = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(st.phase));
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = isNight ? '#E2F1E8' : '#7E99BA';
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }

      // 1. Render subtle translucent wind ribbons only when a breeze gust/roam is active
      if (pageRoamRef.current || gustImpulseRef.current > 0.05) {
        ribbons.forEach((ribbon, idx) => {
          ribbon.phase += ribbon.speed;
          ctx.save();
          ctx.beginPath();

          const startX = ((time * 95 * (idx + 1) * 0.45) % (width + 500)) - 250;
          const ribbonLen = Math.min(width * 0.48, 460);

          for (let step = 0; step <= 1; step += 0.05) {
            const px = startX + step * ribbonLen;
            const py =
              ribbon.yBase +
              Math.sin(step * Math.PI * 2 + ribbon.phase) * ribbon.amplitude +
              Math.cos(time + idx) * 12;

            if (step === 0) {
              ctx.moveTo(px, py);
            } else {
              ctx.lineTo(px, py);
            }
          }

          const grad = ctx.createLinearGradient(startX, 0, startX + ribbonLen, 0);
          grad.addColorStop(0, 'rgba(127, 169, 144, 0)');
          grad.addColorStop(0.5, theme.windRibbonColor || 'rgba(95, 141, 117, 0.11)');
          grad.addColorStop(1, 'rgba(127, 169, 144, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = isZephyr ? 2.2 : 1.6;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.restore();
        });
      }

      // 2. Render ambient fireflies / dewdrops / pollen motes
      motes.forEach((m) => {
        m.pulsePhase += m.pulseSpeed;
        m.x += m.vx + Math.sin(time + m.id) * 0.22;
        m.y += m.vy + Math.cos(m.pulsePhase * 0.7) * 0.18;

        if (m.x > width + 20) m.x = -20;
        if (m.x < -20) m.x = width + 20;
        if (m.y > height + 20) m.y = -20;
        if (m.y < -20) m.y = height + 20;

        const glowAlpha = 0.18 + 0.65 * (0.5 + 0.5 * Math.sin(m.pulsePhase));
        ctx.save();
        ctx.globalAlpha = glowAlpha;
        ctx.fillStyle = m.color;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fill();

        if (isNight) {
          // Firefly bioluminescent outer halo
          ctx.globalAlpha = glowAlpha * 0.28;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.radius * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // 3. Update & render each floating leaf or sakura blossom petal
      const treeRect = treeRef?.current?.getBoundingClientRect();
      const treeZoneRight =
        treeRect && treeRect.width > 0 ? treeRect.right + 75 : Math.min(width * 0.25, 220);
      const isPageFlight = pageRoamRef.current || isZephyr || gustImpulseRef.current > 0.08;

      const nextParticles = [];
      particles.forEach((p) => {
        p.swayPhase += p.swaySpeed * speedMultiplier;
        p.tumblePhase += p.tumbleSpeed * speedMultiplier;
        p.angle += p.angularSpeed;

        const roamBoost = p.isBurst || isPageFlight ? 1 : 0;
        const waveX = roamBoost
          ? Math.max(0.55, p.vx * 2.2) + Math.max(0, gust) * 0.85 * p.depth
          : p.vx + Math.sin(p.swayPhase * 0.8) * 0.18;
        const arcLift =
          Math.sin(p.swayPhase) * (p.kind === 'sakura_petal' ? 0.48 : 0.36) * p.depth;
        const waveY = p.vy + arcLift - gustImpulseRef.current * 0.25 * p.depth;

        p.x += waveX;
        p.y += waveY;

        // Subtle interactive cursor breeze deflection
        const dx = p.x - mouseRef.current.x;
        const dy = p.y - mouseRef.current.y;
        const distSq = dx * dx + dy * dy;
        const influenceRadius = 155;
        if (distSq < influenceRadius * influenceRadius && distSq > 1) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / influenceRadius) * 1.45;
          p.x += (dx / dist) * force + mouseRef.current.vx * 0.12;
          p.y += (dy / dist) * force + mouseRef.current.vy * 0.12;
          p.tumblePhase += 0.03;
        }

        const pastTreeZone = !p.isBurst && !isPageFlight && p.x > treeZoneRight;
        const outOfBounds =
          p.x > width + 45 || p.y > height + 45 || p.y < -60 || pastTreeZone;
        if (outOfBounds) {
          if (p.isBurst) {
            return;
          }
          const origin = getTreeCanopyOrigin(treeRef, width, height);
          p.x = origin.x;
          p.y = origin.y;
        } else if (p.x < -45) {
          p.x = width + 35;
        }

        if (p.kind === 'sakura_petal') {
          drawSakuraPetal(p);
        } else {
          drawLeaf(p);
        }
        nextParticles.push(p);
      });
      particles = nextParticles;

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [theme, breezeMode, reducedMotion, treeRef]);

  if (breezeMode === 'still' || reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 transition-opacity duration-700"
      aria-hidden="true"
    />
  );
};

// ============================================================================
// AMBIENT VECTOR TREE ON LEFT MARGIN (THEME-SYNCED, BUSHY & GUST-REACTIVE)
// ============================================================================

const AmbientLeftTree = ({ theme, breezeMode, isGusting, reducedMotion, treeRef }) => {
  const tp = theme.treePalette || {
    trunk: '#9c928c',
    barkDetail: '#7d736d',
    foliageBack: '#bdd4ce',
    foliageMid: '#99bcb4',
    foliageFront: '#7aa59b',
    leafVein: 'rgba(255,255,255,0.34)',
    flower: '#d8d2f0',
    flowerCenter: '#e8c78b',
    flowerOpacity: 0.92,
    backdropOpacity: 0.2
  };

  const isPaused = breezeMode === 'still' || reducedMotion;
  const isZephyr = breezeMode === 'zephyr';

  const treeVars = {
    '--tree-trunk': tp.trunk,
    '--tree-bark-detail': tp.barkDetail,
    '--tree-foliage-back': tp.foliageBack,
    '--tree-foliage-mid': tp.foliageMid,
    '--tree-foliage-front': tp.foliageFront,
    '--tree-leaf-vein': tp.leafVein,
    '--tree-flower': tp.flower,
    '--tree-flower-center': tp.flowerCenter,
    '--tree-flower-opacity': tp.flowerOpacity,
    '--tree-backdrop-opacity': tp.backdropOpacity,
    '--tree-sway-angle': isGusting ? '4.4deg' : isZephyr ? '2.4deg' : '1.4deg',
    '--tree-sway-speed': isGusting ? '2.2s' : isZephyr ? '5.8s' : '9.5s',
    '--tree-sway-state': isPaused ? 'paused' : 'running'
  };

  return (
    <div
      ref={treeRef}
      style={treeVars}
      className={`hidden lg:block fixed left-0 bottom-0 z-10 pointer-events-none select-none w-[220px] xl:w-[290px] max-h-[82vh] transition-opacity duration-700 ${
        isPaused ? 'opacity-75' : 'opacity-90'
      }`}
      aria-hidden="true"
    >
      <svg
        className={`ambient-tree ${isGusting ? 'is-gusting' : ''} ${isPaused ? 'is-paused' : ''}`}
        viewBox="0 0 380 650"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="trunkFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--tree-trunk, #9c928c)" stopOpacity="1" />
            <stop offset="88%" stopColor="var(--tree-trunk, #9c928c)" stopOpacity="0.92" />
            <stop offset="100%" stopColor="var(--tree-trunk, #9c928c)" stopOpacity="0" />
          </linearGradient>

          <g id="leaf-single">
            <path d="M 0,0 C 9,-10 23,-9 34,0 C 23,9 9,10 0,0 Z" fill="currentColor" />
            <path
              d="M 2,0 Q 16,-0.8 29,0"
              stroke="var(--tree-leaf-vein, rgba(255,255,255,0.34))"
              strokeWidth="1"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          <g id="leaf-sprig-3">
            <use href="#leaf-single" transform="translate(10,0)" />
            <use href="#leaf-single" transform="translate(4,-1) rotate(-38) scale(0.82)" />
            <use href="#leaf-single" transform="translate(4,1) rotate(38) scale(0.82)" />
          </g>

          <g id="leaf-sprig-5">
            <use href="#leaf-single" transform="translate(20,0) scale(1.05)" />
            <use href="#leaf-single" transform="translate(12,-2) rotate(-34) scale(0.9)" />
            <use href="#leaf-single" transform="translate(12,2) rotate(34) scale(0.9)" />
            <use href="#leaf-single" transform="translate(2,-2) rotate(-58) scale(0.74)" />
            <use href="#leaf-single" transform="translate(2,2) rotate(58) scale(0.74)" />
          </g>

          <g id="flower-blossom">
            <g fill="var(--tree-flower, #d8d2f0)">
              <path d="M 0,-2 C -4,-6 -4.5,-11.5 0,-14 C 4.5,-11.5 4,-6 0,-2 Z" transform="rotate(0)" />
              <path d="M 0,-2 C -4,-6 -4.5,-11.5 0,-14 C 4.5,-11.5 4,-6 0,-2 Z" transform="rotate(72)" />
              <path d="M 0,-2 C -4,-6 -4.5,-11.5 0,-14 C 4.5,-11.5 4,-6 0,-2 Z" transform="rotate(144)" />
              <path d="M 0,-2 C -4,-6 -4.5,-11.5 0,-14 C 4.5,-11.5 4,-6 0,-2 Z" transform="rotate(216)" />
              <path d="M 0,-2 C -4,-6 -4.5,-11.5 0,-14 C 4.5,-11.5 4,-6 0,-2 Z" transform="rotate(288)" />
            </g>
            <circle cx="0" cy="0" r="3.2" fill="var(--tree-flower-center, #e8c78b)" />
          </g>

          <g id="flower-bud">
            <path d="M 0,0 C -3,-4 -3,-9 0,-12 C 3,-9 3,-4 0,0 Z" fill="var(--tree-flower, #d8d2f0)" />
            <path d="M -2.5,0 C -1,-2 1,-2 2.5,0 C 1,2 -1,2 -2.5,0 Z" fill="var(--tree-foliage-front, #7ea89e)" />
          </g>

          <path id="petal-single" d="M 0,0 C -3,-4 -3,-9 0,-11 C 3,-9 3,-4 0,0 Z" fill="var(--tree-flower, #d8d2f0)" />
        </defs>

        <style>{`
          .ambient-tree { width: 100%; height: auto; overflow: visible; pointer-events: none; user-select: none; }
          .ambient-tree path, .ambient-tree circle, .ambient-tree ellipse, .ambient-tree use, .ambient-tree g {
            transition: fill 0.6s ease, stroke 0.6s ease, color 0.6s ease, opacity 0.6s ease;
          }
          .foliage-back  { color: var(--tree-foliage-back, #bdd4ce); opacity: 0.78; }
          .foliage-mid   { color: var(--tree-foliage-mid, #99bcb4);  opacity: 0.9; }
          .foliage-front { color: var(--tree-foliage-front, #7aa59b); opacity: 0.98; }
          .flower-layer  { opacity: var(--tree-flower-opacity, 0.92); }
          .canopy-crown     { transform-origin: 48px 215px; animation: treeSway var(--tree-sway-speed, 9.5s) ease-in-out infinite; animation-play-state: var(--tree-sway-state, running); }
          .canopy-mid-right { transform-origin: 52px 322px; animation: treeSway var(--tree-sway-speed, 7.8s) ease-in-out -2.2s infinite; animation-play-state: var(--tree-sway-state, running); }
          .canopy-low-right { transform-origin: 54px 432px; animation: treeSway var(--tree-sway-speed, 8.6s) ease-in-out -4.5s infinite; animation-play-state: var(--tree-sway-state, running); }
          .canopy-left      { transform-origin: 32px 285px; animation: treeSway var(--tree-sway-speed, 10.2s) ease-in-out -1.5s infinite; animation-play-state: var(--tree-sway-state, running); }
          .drift-leaf-1  { animation: ambientDrift 12s ease-in-out infinite; animation-play-state: var(--tree-sway-state, running); }
          .drift-petal-1 { animation: ambientDrift 15s ease-in-out -6s infinite; animation-play-state: var(--tree-sway-state, running); }
          .ambient-tree.is-gusting .canopy-crown,
          .ambient-tree.is-gusting .canopy-mid-right,
          .ambient-tree.is-gusting .canopy-low-right,
          .ambient-tree.is-gusting .canopy-left {
            animation-name: treeGust;
          }
          .ambient-tree.is-paused .canopy-crown,
          .ambient-tree.is-paused .canopy-mid-right,
          .ambient-tree.is-paused .canopy-low-right,
          .ambient-tree.is-paused .canopy-left,
          .ambient-tree.is-paused .drift-leaf-1,
          .ambient-tree.is-paused .drift-petal-1 {
            animation: none;
          }
          @keyframes treeSway {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(var(--tree-sway-angle, 1.4deg)); }
          }
          @keyframes treeGust {
            0% { transform: rotate(0deg); }
            25% { transform: rotate(calc(var(--tree-sway-angle, 4.4deg))); }
            55% { transform: rotate(calc(var(--tree-sway-angle, 4.4deg) * 0.45)); }
            80% { transform: rotate(calc(var(--tree-sway-angle, 4.4deg) * 0.78)); }
            100% { transform: rotate(0deg); }
          }
          @keyframes ambientDrift {
            0%   { transform: translate(0px, 0px) rotate(0deg); opacity: 0; }
            15%  { opacity: 0.8; }
            55%  { transform: translate(42px, 65px) rotate(42deg); opacity: 0.65; }
            85%  { opacity: 0.25; }
            100% { transform: translate(22px, 135px) rotate(-18deg); opacity: 0; }
          }
          @media (prefers-reduced-motion: reduce) {
            .canopy-crown, .canopy-mid-right, .canopy-low-right, .canopy-left, .drift-leaf-1, .drift-petal-1 { animation: none !important; }
          }
        `}</style>

        {/* Bushier Soft Atmospheric Canopy Backdrop */}
        <g fill="var(--tree-foliage-back, #c2d8d3)" opacity="var(--tree-backdrop-opacity, 0.22)">
          <g className="canopy-crown"><ellipse cx="108" cy="142" rx="82" ry="54" transform="rotate(-14 108 142)" /></g>
          <g className="canopy-mid-right"><ellipse cx="196" cy="252" rx="76" ry="48" transform="rotate(-8 196 252)" /></g>
          <g className="canopy-low-right"><ellipse cx="176" cy="378" rx="60" ry="38" transform="rotate(-6 176 378)" /></g>
          <g className="canopy-left"><ellipse cx="22" cy="245" rx="44" ry="36" transform="rotate(14 22 245)" /></g>
        </g>

        {/* Back Foliage Layer (Bushier) */}
        <g className="foliage-back">
          <g className="canopy-left">
            <use href="#leaf-sprig-5" transform="translate(8,232) rotate(-155) scale(1.18)" />
            <use href="#leaf-sprig-5" transform="translate(30,224) rotate(-115) scale(1.05)" />
            <use href="#leaf-sprig-3" transform="translate(22,260) rotate(-125) scale(1.08)" />
          </g>
          <g className="canopy-crown">
            <use href="#leaf-sprig-5" transform="translate(65,162) rotate(-65) scale(1.26)" />
            <use href="#leaf-sprig-5" transform="translate(108,138) rotate(-32) scale(1.22)" />
            <use href="#leaf-sprig-5" transform="translate(86,108) rotate(-52) scale(1.12)" />
            <use href="#leaf-sprig-5" transform="translate(132,120) rotate(-16) scale(1.08)" />
            <use href="#leaf-sprig-3" transform="translate(142,156) rotate(8) scale(1.12)" />
            <use href="#leaf-sprig-3" transform="translate(46,178) rotate(-105) scale(1.02)" />
            <use href="#leaf-sprig-3" transform="translate(168,154) rotate(22) scale(1.0)" />
          </g>
          <g className="canopy-mid-right">
            <use href="#leaf-sprig-5" transform="translate(152,236) rotate(-52) scale(1.22)" />
            <use href="#leaf-sprig-5" transform="translate(198,256) rotate(-14) scale(1.22)" />
            <use href="#leaf-sprig-5" transform="translate(120,256) rotate(-40) scale(1.08)" />
            <use href="#leaf-sprig-5" transform="translate(182,226) rotate(-32) scale(1.06)" />
            <use href="#leaf-sprig-3" transform="translate(182,286) rotate(28) scale(1.08)" />
            <use href="#leaf-sprig-3" transform="translate(232,272) rotate(12) scale(1.0)" />
          </g>
          <g className="canopy-low-right">
            <use href="#leaf-sprig-5" transform="translate(144,368) rotate(-48) scale(1.15)" />
            <use href="#leaf-sprig-5" transform="translate(182,384) rotate(-8) scale(1.12)" />
            <use href="#leaf-sprig-5" transform="translate(114,382) rotate(-34) scale(1.02)" />
            <use href="#leaf-sprig-3" transform="translate(192,404) rotate(24) scale(1.02)" />
            <use href="#leaf-sprig-3" transform="translate(168,342) rotate(-62) scale(0.98)" />
          </g>
        </g>

        {/* Trunk & Branch Structure */}
        <g id="tree-structure">
          <path d="M 8 650 C 24 565, 32 480, 30 395 C 28 330, 22 270, 42 206 C 45 198, 54 201, 52 212 C 45 270, 50 330, 56 395 C 60 478, 66 562, 84 650 Z" fill="url(#trunkFade)" />
          <g className="canopy-left">
            <path d="M 32 292 C 16 272, 2 252, -10 228 C -12 224, -7 221, -4 225 C 10 246, 22 264, 36 278 Z" fill="var(--tree-trunk, #9c928c)" />
          </g>
          <g className="canopy-crown">
            <path d="M 44 230 C 70 192, 102 162, 146 136 C 150 134, 153 138, 148 142 C 108 168, 76 202, 52 240 Z" fill="var(--tree-trunk, #9c928c)" />
            <path d="M 80 184 C 82 158, 86 134, 94 112 C 95 109, 99 111, 98 115 C 91 138, 88 162, 87 186 Z" fill="var(--tree-trunk, #9c928c)" />
            <path d="M 110 164 C 134 160, 158 162, 178 168 C 181 169, 180 173, 176 172 C 156 168, 134 168, 106 172 Z" fill="var(--tree-trunk, #9c928c)" />
          </g>
          <g className="canopy-mid-right">
            <path d="M 48 318 C 100 290, 158 268, 228 256 C 233 255, 234 260, 229 262 C 162 278, 106 304, 54 338 Z" fill="var(--tree-trunk, #9c928c)" />
            <path d="M 126 286 C 142 258, 156 234, 172 210 C 174 207, 178 209, 176 213 C 162 238, 150 264, 136 288 Z" fill="var(--tree-trunk, #9c928c)" />
            <path d="M 164 274 C 186 282, 206 292, 224 304 C 227 306, 224 310, 220 308 C 202 296, 182 288, 158 282 Z" fill="var(--tree-trunk, #9c928c)" />
          </g>
          <g className="canopy-low-right">
            <path d="M 52 424 C 98 408, 144 394, 196 368 C 200 366, 203 370, 198 374 C 148 404, 102 422, 56 446 Z" fill="var(--tree-trunk, #9c928c)" />
            <path d="M 122 400 C 132 380, 142 362, 152 344 C 154 341, 158 343, 156 347 C 147 366, 139 384, 131 402 Z" fill="var(--tree-trunk, #9c928c)" />
            <path d="M 142 396 C 170 396, 194 400, 218 408 C 221 409, 220 413, 216 412 C 192 406, 168 404, 138 404 Z" fill="var(--tree-trunk, #9c928c)" />
          </g>
          <path d="M 38 595 C 40 530, 42 465, 40 405 M 49 545 C 50 505, 51 470, 49 440 M 35 340 C 34 315, 36 285, 42 255" stroke="var(--tree-bark-detail, #7d736d)" strokeWidth="1.5" strokeLinecap="round" opacity="0.32" />
        </g>

        {/* Mid Foliage Layer (Bushier) */}
        <g className="foliage-mid">
          <g className="canopy-left">
            <use href="#leaf-sprig-5" transform="translate(-4,232) rotate(-142) scale(1.08)" />
            <use href="#leaf-sprig-3" transform="translate(18,214) rotate(-108) scale(0.95)" />
            <use href="#leaf-single" transform="translate(14,246) rotate(-110)" />
          </g>
          <g className="canopy-crown">
            <use href="#leaf-sprig-5" transform="translate(88,124) rotate(-82) scale(1.12)" />
            <use href="#leaf-sprig-5" transform="translate(136,140) rotate(-32) scale(1.16)" />
            <use href="#leaf-sprig-5" transform="translate(68,140) rotate(-60) scale(1.02)" />
            <use href="#leaf-sprig-5" transform="translate(112,158) rotate(-6) scale(1.04)" />
            <use href="#leaf-sprig-3" transform="translate(166,166) rotate(12) scale(1.05)" />
            <use href="#leaf-sprig-3" transform="translate(56,186) rotate(-52) scale(1.0)" />
          </g>
          <g className="canopy-mid-right">
            <use href="#leaf-sprig-5" transform="translate(164,220) rotate(-55) scale(1.12)" />
            <use href="#leaf-sprig-5" transform="translate(216,258) rotate(-12) scale(1.16)" />
            <use href="#leaf-sprig-5" transform="translate(136,274) rotate(-26) scale(1.04)" />
            <use href="#leaf-sprig-5" transform="translate(188,244) rotate(-18) scale(1.05)" />
            <use href="#leaf-sprig-3" transform="translate(212,298) rotate(32) scale(1.02)" />
            <use href="#leaf-sprig-3" transform="translate(114,292) rotate(-32) scale(0.96)" />
          </g>
          <g className="canopy-low-right">
            <use href="#leaf-sprig-5" transform="translate(148,352) rotate(-58) scale(1.04)" />
            <use href="#leaf-sprig-5" transform="translate(188,372) rotate(-22) scale(1.06)" />
            <use href="#leaf-sprig-5" transform="translate(126,392) rotate(-18) scale(0.96)" />
            <use href="#leaf-sprig-3" transform="translate(208,408) rotate(18) scale(0.98)" />
          </g>
        </g>

        {/* Front Foliage Layer (Bushier) */}
        <g className="foliage-front">
          <g className="canopy-crown">
            <use href="#leaf-sprig-3" transform="translate(106,114) rotate(-54) scale(1.02)" />
            <use href="#leaf-sprig-3" transform="translate(152,134) rotate(-18) scale(0.98)" />
            <use href="#leaf-sprig-3" transform="translate(82,158) rotate(-36) scale(0.94)" />
            <use href="#leaf-single" transform="translate(74,152) rotate(-38)" />
            <use href="#leaf-single" transform="translate(128,170) rotate(24) scale(0.95)" />
          </g>
          <g className="canopy-mid-right">
            <use href="#leaf-sprig-3" transform="translate(178,208) rotate(-36) scale(1.02)" />
            <use href="#leaf-sprig-3" transform="translate(232,256) rotate(-4) scale(0.98)" />
            <use href="#leaf-sprig-3" transform="translate(160,264) rotate(-16) scale(0.92)" />
            <use href="#leaf-single" transform="translate(146,266) rotate(-18)" />
            <use href="#leaf-single" transform="translate(226,304) rotate(42) scale(0.88)" />
          </g>
          <g className="canopy-low-right">
            <use href="#leaf-sprig-3" transform="translate(158,344) rotate(-42) scale(0.95)" />
            <use href="#leaf-sprig-3" transform="translate(202,368) rotate(-12) scale(0.94)" />
            <use href="#leaf-sprig-3" transform="translate(140,394) rotate(-4) scale(0.88)" />
            <use href="#leaf-single" transform="translate(222,412) rotate(22) scale(0.85)" />
          </g>
        </g>

        {/* Theme-Synced Blossoms & Buds */}
        <g className="flower-layer">
          <g className="canopy-left">
            <use href="#flower-blossom" transform="translate(4,218) scale(0.8)" />
            <use href="#flower-bud" transform="translate(26,236) rotate(-35) scale(0.75)" />
          </g>
          <g className="canopy-crown">
            <use href="#flower-blossom" transform="translate(96,116) scale(0.95)" />
            <use href="#flower-blossom" transform="translate(154,146) scale(0.85)" />
            <use href="#flower-blossom" transform="translate(66,174) scale(0.76)" />
            <use href="#flower-blossom" transform="translate(124,138) scale(0.72)" />
            <use href="#flower-bud" transform="translate(182,168) rotate(78) scale(0.9)" />
            <use href="#flower-bud" transform="translate(122,108) rotate(-25) scale(0.85)" />
          </g>
          <g className="canopy-mid-right">
            <use href="#flower-blossom" transform="translate(178,214) scale(0.92)" />
            <use href="#flower-blossom" transform="translate(236,264) scale(0.84)" />
            <use href="#flower-blossom" transform="translate(154,274) scale(0.72)" />
            <use href="#flower-blossom" transform="translate(204,244) scale(0.7)" />
            <use href="#flower-bud" transform="translate(226,304) rotate(125) scale(0.85)" />
            <use href="#flower-bud" transform="translate(252,246) rotate(55) scale(0.8)" />
          </g>
          <g className="canopy-low-right">
            <use href="#flower-blossom" transform="translate(158,348) scale(0.82)" />
            <use href="#flower-blossom" transform="translate(206,376) scale(0.78)" />
            <use href="#flower-blossom" transform="translate(136,388) scale(0.68)" />
            <use href="#flower-bud" transform="translate(224,410) rotate(95) scale(0.8)" />
          </g>
        </g>

        <g>
          <use href="#leaf-single" className="drift-leaf-1 foliage-front" transform="translate(228,290) scale(0.62)" />
          <use href="#petal-single" className="drift-petal-1 flower-layer" transform="translate(168,392) scale(0.85)" />
        </g>
      </svg>
    </div>
  );
};

// ============================================================================
// INTERACTIVE LIVING CREATURES & SKY PHENOMENA LAYER (BIRDS, BATS, BUTTERFLIES)
// ============================================================================

const InteractiveCreaturesLayer = ({
  theme,
  soundEnabled,
  breezeMode,
  gustNonce,
  pageRoamActive,
  treeRef,
  reducedMotion,
  onCreatureNote
}) => {
  const [creatures, setCreatures] = useState([]);
  const [clickEffects, setClickEffects] = useState([]);
  const pageRoamRef = useRef(pageRoamActive);

  useEffect(() => {
    pageRoamRef.current = pageRoamActive;
  }, [pageRoamActive]);

  const getCanopyPctSpot = () => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const h = typeof window !== 'undefined' ? window.innerHeight : 800;
    const pt = getTreeCanopyOrigin(treeRef, w, h);
    return {
      xPct: Math.max(3, Math.min(20, (pt.x / w) * 100)),
      yPct: Math.max(24, Math.min(72, (pt.y / h) * 100))
    };
  };

  // Initialize theme-matched creatures perched peacefully on the left-side tree
  useEffect(() => {
    if (breezeMode === 'still' || reducedMotion) {
      setCreatures([]);
      return;
    }

    const type = theme.creatureType || 'bird';

    const initialCreatures = Array.from({ length: 2 }, () => {
      const origin = getCanopyPctSpot();
      return {
        id: `${theme.id}-${Math.random()}`,
        type,
        xPct: origin.xPct,
        yPct: origin.yPct,
        state: 'perched',
        facingRight: true,
        scale: 0.94
      };
    });

    setCreatures(initialCreatures);

    // Slow, calm autonomous loop: stays on tree branches by default; roams page only when breeze roam is active
    const interval = setInterval(() => {
      const allowPageRoam = pageRoamRef.current || breezeMode === 'zephyr';
      setCreatures((prev) =>
        prev.map((c) => {
          const rand = Math.random();
          if (!allowPageRoam) {
            // Stay perched on the tree; occasionally hop slowly to another branch on the tree
            if (rand < 0.28) {
              const branch = getCanopyPctSpot();
              return {
                ...c,
                state: 'perched',
                facingRight: branch.xPct >= c.xPct,
                xPct: branch.xPct,
                yPct: branch.yPct
              };
            }
            return c.state === 'flying'
              ? (() => {
                  const branch = getCanopyPctSpot();
                  return {
                    ...c,
                    state: 'perched',
                    facingRight: branch.xPct >= c.xPct,
                    xPct: branch.xPct,
                    yPct: branch.yPct
                  };
                })()
              : c;
          }

          if (c.state === 'perched') {
            if (rand < 0.45) {
              const nextX = 24 + Math.random() * 62;
              const nextY = 16 + Math.random() * 52;
              return {
                ...c,
                state: 'flying',
                facingRight: nextX >= c.xPct,
                xPct: nextX,
                yPct: nextY
              };
            }
            return c;
          } else {
            if (rand < 0.55) {
              const branch = getCanopyPctSpot();
              return {
                ...c,
                state: 'perched',
                facingRight: branch.xPct >= c.xPct,
                xPct: branch.xPct,
                yPct: branch.yPct
              };
            } else {
              const nextX = 20 + Math.random() * 68;
              const nextY = 14 + Math.random() * 56;
              return {
                ...c,
                state: 'flying',
                facingRight: nextX >= c.xPct,
                xPct: nextX,
                yPct: nextY
              };
            }
          }
        })
      );
    }, 9000);

    return () => clearInterval(interval);
  }, [theme.id, theme.creatureType, breezeMode, reducedMotion, treeRef]);

  // When breeze button is clicked, launch creatures gently across the page at a calm speed
  useEffect(() => {
    if (!gustNonce || breezeMode === 'still' || reducedMotion) return;
    const type = theme.creatureType || 'bird';
    const origin = getCanopyPctSpot();
    const gustId = `gust-${Date.now()}-${Math.random()}`;
    const targetX = 36 + Math.random() * 50;
    const targetY = Math.max(14, origin.yPct - 10 + (Math.random() - 0.5) * 18);

    setCreatures((prev) => {
      const updated = prev.map((c) => {
        const destX = 24 + Math.random() * 58;
        const destY = 16 + Math.random() * 48;
        return {
          ...c,
          state: 'flying',
          facingRight: destX >= c.xPct,
          xPct: destX,
          yPct: destY
        };
      });
      return [
        ...updated.slice(-2),
        {
          id: gustId,
          type,
          xPct: origin.xPct,
          yPct: origin.yPct,
          state: 'flying',
          facingRight: true,
          scale: 0.96,
          isTransient: true
        }
      ];
    });

    const flyTimer = setTimeout(() => {
      setCreatures((prev) =>
        prev.map((c) =>
          c.id === gustId
            ? { ...c, xPct: targetX, yPct: targetY, facingRight: targetX >= c.xPct }
            : c
        )
      );
    }, 100);

    // Return or glide out calmly
    const exitTimer = setTimeout(() => {
      setCreatures((prev) =>
        prev.map((c) =>
          c.id === gustId ? { ...c, xPct: 108, yPct: Math.max(12, targetY - 6) } : c
        )
      );
    }, 8500);

    const cleanupTimer = setTimeout(() => {
      setCreatures((prev) => prev.filter((c) => c.id !== gustId));
    }, 15500);

    return () => {
      clearTimeout(flyTimer);
      clearTimeout(exitTimer);
      clearTimeout(cleanupTimer);
    };
  }, [gustNonce, theme.creatureType, breezeMode, reducedMotion]);

  // Smoothly return roaming creatures back to the tree once the breeze window ends
  useEffect(() => {
    if (pageRoamActive || breezeMode !== 'gentle') return;
    setCreatures((prev) =>
      prev
        .filter((c) => !c.isTransient)
        .map((c) => {
          const branch = getCanopyPctSpot();
          return {
            ...c,
            state: 'perched',
            facingRight: branch.xPct >= c.xPct,
            xPct: branch.xPct,
            yPct: branch.yPct
          };
        })
    );
  }, [pageRoamActive, breezeMode]);

  const handleCreatureClick = (creature, e) => {
    e.stopPropagation();
    playCreatureSound(soundEnabled, creature.type);

    const effectId = Date.now() + Math.random();
    const labelMap = {
      bird: 'Chirp-trill!',
      mejiro: 'Mejiro song!',
      bat: '((•)) Sonar ping!',
      butterfly: 'Flutter chime!',
      dragonfly: 'Zip!',
      moth: 'Luna glow!'
    };

    setClickEffects((prev) => [
      ...prev,
      {
        id: effectId,
        xPct: creature.xPct,
        yPct: creature.yPct,
        type: creature.type,
        text: labelMap[creature.type] || 'Chime!'
      }
    ]);

    setTimeout(() => {
      setClickEffects((prev) => prev.filter((ef) => ef.id !== effectId));
    }, 1300);

    if (onCreatureNote) {
      onCreatureNote(creature.type);
    }

    // Gently flutter to another branch on the tree (or sky spot if page roam is active)
    const dest =
      pageRoamRef.current || breezeMode === 'zephyr'
        ? { xPct: 20 + Math.random() * 68, yPct: 14 + Math.random() * 54, state: 'flying' }
        : { ...getCanopyPctSpot(), state: 'perched' };

    setCreatures((prev) =>
      prev.map((c) =>
        c.id === creature.id
          ? {
              ...c,
              state: dest.state,
              facingRight: dest.xPct >= c.xPct,
              xPct: dest.xPct,
              yPct: dest.yPct
            }
          : c
      )
    );
  };

  if (breezeMode === 'still' || reducedMotion) return null;

  // Render bespoke vector artwork for each creature type
  const renderCreatureSVG = (c) => {
    const isFlying = c.state === 'flying';

    if (c.type === 'bat') {
      // Cute Nocturnal Bat (Flaps in flight, or hangs/perches peacefully)
      return (
        <svg viewBox="0 0 64 48" className="w-12 h-9 overflow-visible drop-shadow-md">
          <g transform="translate(32, 24)">
            {/* Left Wing */}
            <motion.path
              d="M -4 0 C -14 -14, -26 -12, -30 2 C -22 2, -16 6, -12 10 C -8 6, -5 4, -4 0 Z"
              fill="#2B3D37"
              stroke="#7FA990"
              strokeWidth="1.2"
              animate={
                isFlying
                  ? { rotate: [-28, 24, -28], scaleY: [1, 0.75, 1] }
                  : { rotate: -8, scaleY: 0.92 }
              }
              transition={
                isFlying
                  ? { duration: 0.34, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.5 }
              }
            />
            {/* Right Wing */}
            <motion.path
              d="M 4 0 C 14 -14, 26 -12, 30 2 C 22 2, 16 6, 12 10 C 8 6, 5 4, 4 0 Z"
              fill="#2B3D37"
              stroke="#7FA990"
              strokeWidth="1.2"
              animate={
                isFlying
                  ? { rotate: [28, -24, 28], scaleY: [1, 0.75, 1] }
                  : { rotate: 8, scaleY: 0.92 }
              }
              transition={
                isFlying
                  ? { duration: 0.34, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.5 }
              }
            />
            {/* Bat Body & Cute Pointed Ears */}
            <ellipse cx="0" cy="2" rx="6.5" ry="7.5" fill="#1F2D28" stroke="#7FA990" strokeWidth="1.2" />
            <path d="M -5 -4 L -7 -12 L -1 -6 Z" fill="#1F2D28" stroke="#7FA990" strokeWidth="1" />
            <path d="M 5 -4 L 7 -12 L 1 -6 Z" fill="#1F2D28" stroke="#7FA990" strokeWidth="1" />
            {/* Glowing Golden Nocturnal Eyes */}
            <circle cx="-2.4" cy="0" r="1.4" fill="#E2B86B" />
            <circle cx="2.4" cy="0" r="1.4" fill="#E2B86B" />
            {/* Tiny Happy Smile */}
            <path d="M -1.5 3 Q 0 4.5 1.5 3" stroke="#A8E6CF" strokeWidth="1" fill="none" />
          </g>
        </svg>
      );
    }

    if (c.type === 'butterfly' || c.type === 'moth') {
      const wingPrimary = c.type === 'moth' ? '#95C8B8' : '#F4A261';
      const wingSecondary = c.type === 'moth' ? '#C7B8EA' : '#FFE5B4';
      const bodyColor = c.type === 'moth' ? '#3D4E5D' : '#2C3531';
      return (
        <svg viewBox="0 0 56 48" className="w-11 h-9 overflow-visible drop-shadow-xs">
          <g transform="translate(28, 24)">
            {/* Left Fore & Hind Wing */}
            <motion.g
              animate={
                isFlying
                  ? { scaleX: [1, 0.28, 1], rotate: [-8, 10, -8] }
                  : { scaleX: [0.92, 0.65, 0.92] }
              }
              transition={{
                duration: isFlying ? 0.32 : 2.6,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            >
              <path
                d="M -2 -2 C -14 -18, -26 -10, -20 2 C -16 8, -6 6, -2 2 Z"
                fill={wingPrimary}
                opacity="0.92"
              />
              <path
                d="M -2 2 C -16 6, -18 18, -8 15 C -4 13, -2 7, -2 2 Z"
                fill={wingSecondary}
                opacity="0.9"
              />
              <circle cx="-12" cy="-4" r="2.2" fill="#FFFFFF" opacity="0.75" />
            </motion.g>
            {/* Right Fore & Hind Wing */}
            <motion.g
              animate={
                isFlying
                  ? { scaleX: [1, 0.28, 1], rotate: [8, -10, 8] }
                  : { scaleX: [0.92, 0.65, 0.92] }
              }
              transition={{
                duration: isFlying ? 0.32 : 2.6,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            >
              <path
                d="M 2 -2 C 14 -18, 26 -10, 20 2 C 16 8, 6 6, 2 2 Z"
                fill={wingPrimary}
                opacity="0.92"
              />
              <path
                d="M 2 2 C 16 6, 18 18, 8 15 C 4 13, 2 7, 2 2 Z"
                fill={wingSecondary}
                opacity="0.9"
              />
              <circle cx="12" cy="-4" r="2.2" fill="#FFFFFF" opacity="0.75" />
            </motion.g>
            {/* Body & Antennae */}
            <ellipse cx="0" cy="2" rx="2.2" ry="7" fill={bodyColor} />
            <path d="M -1 -4 Q -4 -10 -7 -9" stroke={bodyColor} strokeWidth="1" fill="none" />
            <path d="M 1 -4 Q 4 -10 7 -9" stroke={bodyColor} strokeWidth="1" fill="none" />
          </g>
        </svg>
      );
    }

    if (c.type === 'dragonfly') {
      // Iridescent Golden Hour Dragonfly
      return (
        <svg viewBox="0 0 60 44" className="w-11 h-8 overflow-visible drop-shadow-xs">
          <g transform="translate(30, 22)">
            <motion.g
              animate={{ rotate: isFlying ? [-12, 12, -12] : [-3, 3, -3] }}
              transition={{ duration: isFlying ? 0.18 : 1.8, repeat: Infinity }}
            >
              <ellipse cx="-12" cy="-4" rx="11" ry="3.2" fill="#E3EEF7" stroke="#D97757" strokeWidth="0.9" opacity="0.85" />
              <ellipse cx="12" cy="-4" rx="11" ry="3.2" fill="#E3EEF7" stroke="#D97757" strokeWidth="0.9" opacity="0.85" />
              <ellipse cx="-10" cy="2" rx="9" ry="2.6" fill="#FBE5DC" stroke="#5B8C75" strokeWidth="0.8" opacity="0.8" />
              <ellipse cx="10" cy="2" rx="9" ry="2.6" fill="#FBE5DC" stroke="#5B8C75" strokeWidth="0.8" opacity="0.8" />
            </motion.g>
            <rect x="-1.6" y="-8" width="3.2" height="22" rx="1.6" fill="#D97757" />
            <circle cx="0" cy="-9" r="3.2" fill="#342B27" />
          </g>
        </svg>
      );
    }

    // Default: Morning Songbird ('bird') or Sakura Japanese White-Eye ('mejiro')
    const isMejiro = c.type === 'mejiro';
    const bodyFill = isMejiro ? '#79A86B' : '#4E7D63';
    const breastFill = isMejiro ? '#F9F3E3' : '#F4D8CD';
    const wingFill = isMejiro ? '#58824B' : '#385E49';

    return (
      <svg viewBox="0 0 58 48" className="w-11 h-9 overflow-visible drop-shadow-xs">
        <g
          transform={`translate(29, 25) scale(${c.facingRight ? 1 : -1}, 1)`}
        >
          {/* Tail Feathers */}
          <path d="M -10 2 L -21 -3 L -19 4 Z" fill={wingFill} />
          {/* Rounded Bird Body */}
          <ellipse cx="-1" cy="2" rx="11" ry="8.5" fill={bodyFill} />
          {/* Warm Soft Breast */}
          <path
            d="M 1 2 C 7 2, 10 6, 6 9 C 1 11, -5 9, -4 5 Z"
            fill={breastFill}
          />
          {/* Head */}
          <circle cx="7" cy="-4" r="6.5" fill={bodyFill} />
          {/* Characteristic White Eye-Ring for Sakura Mejiro Bird */}
          {isMejiro && (
            <circle cx="9" cy="-5" r="2.6" fill="#FFFFFF" />
          )}
          <circle cx="9" cy="-5" r="1.4" fill="#1E2623" />
          {/* Cute Rosy Cheek */}
          <circle cx="7" cy="-2.2" r="1.6" fill="#E8889E" opacity="0.65" />
          {/* Beak */}
          <path d="M 13 -5.5 L 18 -3.5 L 13 -2 Z" fill="#E59A54" />
          {/* Flapping or Folded Wing */}
          <motion.path
            d="M -4 -1 C -1 -12, 6 -10, 4 1 C 1 4, -3 3, -4 -1 Z"
            fill={wingFill}
            animate={
              isFlying
                ? { rotate: [-38, 28, -38], y: [-2, 2, -2] }
                : { rotate: [0, -5, 0] }
            }
            transition={{
              duration: isFlying ? 0.28 : 2.4,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
          {/* Tiny Legs when Perched */}
          {!isFlying && (
            <g stroke="#5C4D42" strokeWidth="1.3" strokeLinecap="round">
              <line x1="-2" y1="10" x2="-3" y2="15" />
              <line x1="2" y1="10" x2="3" y2="15" />
            </g>
          )}
        </g>
      </svg>
    );
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {/* =====================================================================
          ROAMING & PERCHING CREATURES (CLICKABLE WITH AUTHENTIC SOUNDS)
      ===================================================================== */}
      {creatures.map((creature) => (
        <motion.div
          key={creature.id}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{
            opacity: 1,
            scale: creature.scale,
            left: `${creature.xPct}%`,
            top: `${creature.yPct}%`
          }}
          transition={{
            left: { duration: 7.8, ease: [0.22, 0.72, 0.36, 1] },
            top: { duration: 7.8, ease: [0.52, 0.08, 0.25, 1] },
            opacity: { duration: 0.6 },
            scale: { duration: 0.6 }
          }}
          style={{ position: 'fixed' }}
          className="pointer-events-auto z-30 -translate-x-1/2 -translate-y-1/2 group"
        >
          <button
            type="button"
            onClick={(e) => handleCreatureClick(creature, e)}
            className="relative p-1.5 rounded-full cursor-pointer focus:outline-none transition-transform duration-200 hover:scale-125 active:scale-95"
            title={theme.creaturePrompt}
          >
            {/* Subtle Perch Indicator Shadow & Note When Sitting */}
            {creature.state === 'perched' && (
              <motion.span
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: [0.4, 0.9, 0.4], y: [-2, -6, -2] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="absolute -top-3 right-0 text-[10px] pointer-events-none select-none"
              >
                {creature.type === 'bat' ? '' : creature.type === 'mejiro' ? '' : '♪'}
              </motion.span>
            )}

            {renderCreatureSVG(creature)}

            {/* Hover Tooltip Pill */}
            <span
              style={{
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.border,
                color: theme.textPrimary
              }}
              className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute left-1/2 -translate-x-1/2 -bottom-6 whitespace-nowrap px-2 py-0.5 rounded-full border text-[10px] font-semibold shadow-xs"
            >
              {creature.state === 'perched' ? `Perched • ${theme.creaturePrompt}` : theme.creaturePrompt}
            </span>
          </button>
        </motion.div>
      ))}

      {/* =====================================================================
          CLICK SOUNDWAVE / BLOSSOM / SONAR RIPPLE BURSTS
      ===================================================================== */}
      <AnimatePresence>
        {clickEffects.map((ef) => (
          <motion.div
            key={ef.id}
            initial={{ opacity: 1, scale: 0.6, y: 0 }}
            animate={{ opacity: 0, scale: 1.55, y: -28 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            style={{
              left: `${ef.xPct}%`,
              top: `${ef.yPct}%`,
              color: theme.accentSecondary
            }}
            className="fixed -translate-x-1/2 -translate-y-1/2 pointer-events-none z-40 flex flex-col items-center"
          >
            <span
              style={{
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.border,
                color: theme.textPrimary
              }}
              className="px-2.5 py-1 rounded-full border text-[11px] font-bold shadow-sm whitespace-nowrap"
            >
              {ef.text}
            </span>
            {ef.type === 'bat' && (
              <span className="w-12 h-12 rounded-full border-2 border-amber-300/60 animate-ping mt-1" />
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

// ============================================================================
// INTERACTIVE SUNLIGHT, CELESTIAL & BOTANICAL HERO ILLUSTRATION
// ============================================================================

const SereneWorkspaceIllustration = ({ theme, breezeMode }) => {
  const isNight = theme.skyMode === 'night';
  const isGolden = theme.skyMode === 'golden';
  const swayDuration = breezeMode === 'zephyr' ? 3.2 : breezeMode === 'still' ? 0 : 4.8;

  return (
    <div className="relative w-full max-w-[460px] mx-auto select-none">
      {/* Soft Card Container for Atmospheric Workspace Visual */}
      <div
        style={{
          backgroundColor: theme.surface,
          borderColor: theme.border
        }}
        className="rounded-3xl border ring-1 ring-black/5 p-5 sm:p-6 shadow-sm relative overflow-hidden transition-colors duration-700"
      >
        {/* Subtle Sky / Sunbeam Glow Overlay */}
        <div
          style={{
            opacity: isNight ? 0.3 : 0.44,
            background: `radial-gradient(circle at 76% 22%, ${theme.accentSecondarySoft}, transparent 68%)`
          }}
          className="absolute inset-0 pointer-events-none transition-opacity duration-700"
        />

        <svg
          viewBox="0 0 460 330"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto relative z-10"
          role="img"
          aria-label="Serene developer workspace illustration"
        >
          {/* Atmospheric Window / Sky Backdrop Orbs */}
          <circle
            cx="335"
            cy="102"
            r="84"
            fill={theme.accentSecondarySoft}
            opacity={isNight ? '0.5' : '0.85'}
            className="transition-all duration-700"
          />
          <circle
            cx="145"
            cy="140"
            r="88"
            fill={theme.accentPrimarySoft}
            opacity={isNight ? '0.42' : '0.64'}
            className="transition-all duration-700"
          />

          {/* Sky Orb: Sun by Day, Golden Orb at Sunset, Crescent Moon & Stars at Night */}
          {isNight ? (
            <g>
              <circle cx="372" cy="74" r="19" fill="#E2B86B" />
              <circle cx="380" cy="68" r="15" fill={theme.surface} />
              <g fill="#E2B86B">
                <circle cx="330" cy="56" r="2" opacity="0.8" />
                <circle cx="398" cy="102" r="1.6" opacity="0.65" />
                <circle cx="312" cy="92" r="1.8" opacity="0.7" />
              </g>
            </g>
          ) : (
            <g>
              <circle
                cx="372"
                cy="74"
                r="20"
                fill={isGolden ? '#E88D57' : '#F6BD60'}
              />
              <circle
                cx="372"
                cy="74"
                r="29"
                stroke={isGolden ? '#E88D57' : '#F6BD60'}
                strokeWidth="1.75"
                strokeDasharray="4 4"
                opacity="0.65"
              />
            </g>
          )}

          {/* Soft Telemetry Node in Sky */}
          <g opacity="0.9">
            <rect
              x="56"
              y="54"
              width="92"
              height="32"
              rx="16"
              fill={theme.surfaceElevated}
              stroke={theme.border}
              strokeWidth="1.75"
            />
            <circle cx="75" cy="70" r="4.5" fill={theme.accentPrimary} />
            <line
              x1="88"
              y1="70"
              x2="130"
              y2="70"
              stroke={theme.textMuted}
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.45"
            />
          </g>

          {/* Connecting Flow Curve */}
          <path
            d="M148 70 C206 70, 218 116, 272 116"
            stroke={theme.accentPrimary}
            strokeWidth="1.75"
            strokeDasharray="5 5"
            opacity="0.45"
          />

          {/* Botanical Monstera Plant on Left of Desk (Sways gently with breezeMode) */}
          <g>
            <motion.g
              style={{ transformOrigin: '94px 236px' }}
              animate={
                breezeMode === 'still'
                  ? { rotate: 0 }
                  : { rotate: [-1.8, 2.8, -1.2, 2.0, -1.8] }
              }
              transition={
                breezeMode === 'still'
                  ? {}
                  : { duration: swayDuration, repeat: Infinity, ease: 'easeInOut' }
              }
            >
              <path
                d="M94 236 C72 214, 62 187, 76 174 C90 184, 96 210, 94 236 Z"
                fill={theme.accentPrimary}
              />
              <path
                d="M95 236 C115 208, 130 190, 118 172 C100 182, 95 207, 95 236 Z"
                fill={theme.accentPrimary}
                opacity="0.82"
              />
              <path
                d="M94 236 C94 204, 88 168, 98 156 C108 168, 102 204, 94 236 Z"
                fill={theme.accentPrimary}
                opacity="0.95"
              />
            </motion.g>

            {/* Terracotta Pot */}
            <path
              d="M72 244 L116 244 L110 287 C109 290, 105 292, 102 292 L86 292 C83 292, 79 290, 78 287 Z"
              fill={theme.accentSecondary}
              opacity="0.92"
            />
            <rect
              x="68"
              y="236"
              width="52"
              height="10"
              rx="5"
              fill={theme.accentSecondary}
            />
          </g>

          {/* Developer Character at Desk (User's Custom SVG Avatar + Theme-Synced Hoodie) */}
          <g transform="translate(125, 73) scale(0.275)">
            {/* Hoodie Torso & Inner Hood */}
            <g
              stroke={theme.isDark ? '#101815' : '#1C2420'}
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="M 55 800
                   C 68 705, 85 615, 132 572
                   C 175 534, 240 515, 315 505
                   L 485 505
                   C 560 515, 625 534, 668 572
                   C 715 615, 732 705, 745 800 Z"
                fill={theme.accentPrimary}
              />
              <path
                d="M 162 678 C 168 725, 174 765, 178 800"
                fill="none"
                stroke={theme.isDark ? '#101815' : '#1C2420'}
                strokeWidth="4.5"
              />
              <path
                d="M 638 678 C 632 725, 626 765, 622 800"
                fill="none"
                stroke={theme.isDark ? '#101815' : '#1C2420'}
                strokeWidth="4.5"
              />
              <path
                d="M 248 492
                   C 242 440, 278 416, 338 424
                   L 462 424
                   C 522 416, 558 440, 552 492
                   C 535 552, 468 585, 400 585
                   C 332 585, 265 552, 248 492 Z"
                fill={theme.accentPrimary}
              />
              <path
                d="M 248 492
                   C 242 440, 278 416, 338 424
                   L 462 424
                   C 522 416, 558 440, 552 492
                   C 535 552, 468 585, 400 585
                   C 332 585, 265 552, 248 492 Z"
                fill="#000000"
                opacity="0.24"
                stroke="none"
              />
            </g>

            {/* Head, Neck, Ears & Facial Features */}
            <g>
              <path
                d="M 344 435
                   L 344 505
                   C 344 532, 372 562, 400 572
                   C 428 562, 456 532, 456 505
                   L 456 435 Z"
                fill="#ECC09E"
              />
              <path
                d="M 344 452
                   C 366 478, 434 478, 456 452
                   L 456 486
                   C 430 506, 370 506, 344 486 Z"
                fill="#D8AA86"
              />
              <path
                d="M 314 316
                   C 292 310, 282 328, 288 354
                   C 293 374, 304 388, 318 386 Z"
                fill="#ECC09E"
                stroke="#141414"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              <path
                d="M 299 336 C 296 348, 299 362, 308 368"
                fill="none"
                stroke="#8B6043"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 486 316
                   C 508 310, 518 328, 512 354
                   C 507 374, 496 388, 482 386 Z"
                fill="#ECC09E"
                stroke="#141414"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              <path
                d="M 501 336 C 504 348, 501 362, 492 368"
                fill="none"
                stroke="#8B6043"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 309 265
                   C 309 210, 491 210, 491 265
                   L 485 352
                   C 479 408, 442 454, 400 468
                   C 358 454, 321 408, 315 352 Z"
                fill="#ECC09E"
                stroke="#141414"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />

              {/* Eyebrows */}
              <path
                d="M 336 310 C 350 300, 370 299, 384 306"
                fill="none"
                stroke="#231F20"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M 416 306 C 430 299, 450 300, 464 310"
                fill="none"
                stroke="#231F20"
                strokeWidth="8"
                strokeLinecap="round"
              />

              {/* Eyes with Subtle Catchlights */}
              <g>
                <path
                  d="M 342 332 C 352 321, 372 321, 381 332"
                  fill="none"
                  stroke="#141414"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="362" cy="333" r="6.5" fill="#231F20" />
                <circle cx="360" cy="331" r="1.8" fill="#FFFFFF" />
                <path
                  d="M 419 332 C 428 321, 448 321, 458 332"
                  fill="none"
                  stroke="#141414"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="438" cy="333" r="6.5" fill="#231F20" />
                <circle cx="436" cy="331" r="1.8" fill="#FFFFFF" />
              </g>

              {/* Nose */}
              <path
                d="M 408 336
                   C 410 352, 415 362, 415 369
                   C 415 377, 404 381, 396 380
                   C 390 379, 385 376, 383 372"
                fill="none"
                stroke="#6E4930"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 418 363 C 423 366, 424 372, 419 376"
                fill="none"
                stroke="#6E4930"
                strokeWidth="2.6"
                strokeLinecap="round"
              />

              {/* Smile */}
              <path
                d="M 362 406 Q 400 426 438 406"
                fill="none"
                stroke="#3D2619"
                strokeWidth="3.8"
                strokeLinecap="round"
              />
              <path
                d="M 358 403 Q 361 408 360 412"
                fill="none"
                stroke="#8B6043"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M 442 403 Q 439 408 440 412"
                fill="none"
                stroke="#8B6043"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M 390 426 Q 400 431 410 426"
                fill="none"
                stroke="#C48F6B"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>

            {/* Theme-Synced Hoodie Collar Folds & Drawstrings */}
            <g
              stroke={theme.isDark ? '#101815' : '#1C2420'}
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="M 248 492
                   C 248 538, 304 568, 400 578
                   C 374 556, 336 534, 306 502
                   C 282 478, 256 462, 248 492 Z"
                fill={theme.accentPrimary}
              />
              <path
                d="M 552 492
                   C 552 538, 496 568, 400 578
                   C 426 556, 464 534, 494 502
                   C 518 478, 544 462, 552 492 Z"
                fill={theme.accentPrimary}
              />
              <path
                d="M 354 548 C 352 630, 354 715, 355 800"
                fill="none"
                stroke={theme.accentPrimarySoft}
                strokeWidth="9"
                strokeLinecap="round"
              />
              <path
                d="M 462 544 C 464 628, 462 715, 461 800"
                fill="none"
                stroke={theme.accentPrimarySoft}
                strokeWidth="9"
                strokeLinecap="round"
              />
            </g>

            {/* Wavy/Curly Hair */}
            <g>
              <path
                d="M 308 326
                   C 302 302, 294 282, 288 262
                   C 276 244, 278 218, 296 205
                   C 295 182, 316 164, 342 162
                   C 356 142, 392 135, 418 144
                   C 444 134, 476 145, 488 166
                   C 512 172, 524 196, 518 220
                   C 530 238, 526 266, 512 282
                   C 506 298, 498 314, 492 326
                   C 488 296, 486 266, 480 248
                   C 462 240, 440 245, 422 252
                   C 402 260, 384 256, 376 270
                   C 368 286, 350 296, 332 288
                   C 320 296, 314 312, 308 326 Z"
                fill="#111315"
              />
              <g fill="none" stroke="#2D3136" strokeWidth="3.5" strokeLinecap="round">
                <path d="M 340 278 C 358 274, 366 254, 358 238" />
                <path d="M 378 258 C 398 256, 408 236, 396 220" />
                <path d="M 418 242 C 440 240, 452 222, 444 202" />
                <path d="M 326 240 C 316 224, 326 204, 346 200" />
                <path d="M 370 198 C 384 178, 416 176, 434 192" />
                <path d="M 464 218 C 482 212, 494 226, 488 242" />
              </g>
            </g>
          </g>

          {/* Minimalist Laptop on Desk */}
          <g>
            <rect
              x="182"
              y="216"
              width="106"
              height="68"
              rx="10"
              fill={theme.isDark ? '#141C1A' : theme.textPrimary}
            />
            <rect
              x="188"
              y="222"
              width="94"
              height="56"
              rx="6"
              fill={theme.surface}
              opacity="0.14"
            />
            <circle cx="235" cy="250" r="11" fill={theme.accentSecondarySoft} />
            <circle cx="235" cy="250" r="5" fill={theme.accentSecondary} />
            <rect x="166" y="284" width="138" height="8" rx="4" fill={theme.border} />
          </g>

          {/* Cup of Assam Tea on Right of Desk */}
          <g>
            <rect
              x="342"
              y="258"
              width="34"
              height="34"
              rx="9"
              fill={theme.accentTertiarySoft}
              stroke={theme.accentTertiary}
              strokeWidth="2"
            />
            <path
              d="M376 266 C384 266, 384 282, 376 282"
              stroke={theme.accentTertiary}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M353 248 C351 242, 357 240, 355 234"
              stroke={theme.accentSecondary}
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.65"
            />
            <path
              d="M364 250 C362 244, 368 242, 366 236"
              stroke={theme.accentSecondary}
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.55"
            />
          </g>

          {/* Wooden Desk Surface Line */}
          <line
            x1="36"
            y1="293"
            x2="424"
            y2="293"
            stroke={theme.textPrimary}
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.2"
          />
        </svg>

        {/* Clean Static Atmosphere Caption */}
        <div
          style={{
            backgroundColor: theme.bgPrimary,
            borderColor: theme.border,
            color: theme.textMuted
          }}
          className="mt-2 px-3.5 py-2 rounded-2xl border text-[11px] flex items-center justify-between gap-2"
        >
          <span className="font-medium truncate">{theme.periodName}</span>
          <span className="font-mono shrink-0">Jorhat, Assam</span>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// STRUCTURED PROJECT CATALOG & TECHNICAL STACK DATA
// ============================================================================

const PROJECTS_CATALOG = [
  {
    id: 'sunlit-pages',
    num: '01',
    repoName: 'sunlit-pages',
    liveUrl: 'https://sunlitpages.vercel.app',
    iframeBlocked: true,
    title: 'Sunlit Pages - Distraction-Free Reading Room',
    shortTitle: 'Sunlit Pages',
    role: 'Full-Stack Web App | Next.js & TypeScript',
    status: 'Live on Vercel',
    accentKey: 'primary',
    screenshots: [
      {
        src: 'https://raw.githubusercontent.com/reetiksil/sunlit-pages/main/docs/images/hero.png',
        caption: 'Sunlit Pages - Landing & Quiet Reading Sanctuary'
      },
      {
        src: 'https://raw.githubusercontent.com/reetiksil/sunlit-pages/main/docs/images/catalog.png',
        caption: 'Story Catalog & Genre Discovery'
      },
      {
        src: 'https://raw.githubusercontent.com/reetiksil/sunlit-pages/main/docs/images/reader.png',
        caption: 'Immersive Reader with Calibrated Themes & Typography'
      },
      {
        src: 'https://raw.githubusercontent.com/reetiksil/sunlit-pages/main/docs/images/admin-studio.png',
        caption: 'Curator & Admin Studio Dashboard'
      }
    ],
    summary:
      'A quiet reading room for web fiction and personal EPUB/PDF documents, featuring 5 calibrated reading themes, 5 typography presets, genre-aware ambient animations, and a curator studio.',
    highlights: [
      'WCAG AA calibrated Day, Sepia, Paper, Night, and True-Dark modes with granular font size, leading, and distraction-free focus controls.',
      'Local browser EPUB/PDF reader, instrumental soundscapes, and viewport-isolated ambient presets tested with Vitest and Playwright.'
    ],
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vitest', 'Playwright'],
    links: [
      { label: 'Live Site', href: 'https://sunlitpages.vercel.app' },
      { label: 'GitHub Repo', href: 'https://github.com/reetiksil/sunlit-pages' }
    ]
  },
  {
    id: 'skin-lesion',
    num: '02',
    repoName: null,
    liveUrl: null,
    title: 'Skin Lesion Segmentation & Classification',
    shortTitle: 'Skin Lesion AI',
    role: 'MCA Minor Project | Medical CV / Deep Learning',
    status: 'Kaggle Notebooks',
    accentKey: 'secondary',
    screenshots: [
      {
        src: '/projects/skin-lesion/seg-samples.jpg',
        caption: 'ResNet34 U-Net Masks & Boundary Overlays (Sample Dice: 97.08% – 98.61%)',
        contain: true
      },
      {
        src: '/projects/skin-lesion/seg-curves.png',
        caption: 'Iteration 3: Focal Tversky + BCE Loss & Dice Coefficient Curves',
        contain: true
      },
      {
        src: '/projects/skin-lesion/convnext-confusion-matrix.png',
        caption: 'Normalized Confusion Matrix — convnext_tiny across 7 Lesion Classes',
        contain: true
      },
      {
        src: '/projects/skin-lesion/convnext-curves.png',
        caption: 'convnext_tiny: Training/Validation Loss & Validation Macro-F1',
        contain: true
      },
      {
        src: '/projects/skin-lesion/efficientnet-curves.png',
        caption: 'efficientnet_b3: Training/Validation Loss & Validation Macro-F1',
        contain: true
      }
    ],
    kaggleNotebooks: [
      {
        stage: 'Stage 01 · Segmentation',
        title: 'Skin Lesion Segmentation Pipeline v4 (ResNet34 · 50 Epochs)',
        slug: 'reetiksil/skin-lesion-segmentation-pipelinev4-resnet34-50ep',
        metric: 'Val Dice ~0.95',
        description:
          'U-Net with a pretrained ResNet34 encoder trained using Focal Tversky + BCE loss to isolate dermoscopic lesion masks and boundary overlays before classification.',
        href: 'https://www.kaggle.com/code/reetiksil/skin-lesion-segmentation-pipelinev4-resnet34-50ep'
      },
      {
        stage: 'Stage 02 · Classification',
        title: '7-Class Skin Lesion Classification Stage',
        slug: 'reetiksil/classification-stage',
        metric: '0.8296 Test Macro-F1',
        description:
          'Benchmarks ConvNeXt-Tiny, EfficientNet-B3, classical feature-head classifiers (SVM RBF, Random Forest, LogReg, KNN), and average ensembling across 7 lesion classes.',
        href: 'https://www.kaggle.com/code/reetiksil/classification-stage'
      }
    ],
    comparisonTable: {
      title: 'Classification Benchmark & Ensemble Comparison',
      subtitle: 'Evaluation across deep backbones, feature heads, and ensemble averaging',
      rows: [
        { candidate: 'convnext_tiny', valMacroF1: 0.8119, valBalancedAcc: 0.8173, testMacroF1: 0.8087 },
        { candidate: 'ENSEMBLE (average)', valMacroF1: 0.8049, valBalancedAcc: 0.8173, testMacroF1: 0.8296 },
        { candidate: 'Head: SVM (RBF)', valMacroF1: 0.8029, valBalancedAcc: 0.7657, testMacroF1: 0.799 },
        { candidate: 'Head: Random Forest', valMacroF1: 0.8, valBalancedAcc: 0.765, testMacroF1: 0.7941 },
        { candidate: 'Head: LogReg', valMacroF1: 0.7973, valBalancedAcc: 0.7824, testMacroF1: 0.8034 },
        { candidate: 'Head: KNN (k=15)', valMacroF1: 0.7902, valBalancedAcc: 0.7472, testMacroF1: 0.7875 },
        { candidate: 'efficientnet_b3', valMacroF1: 0.7626, valBalancedAcc: 0.7696, testMacroF1: 0.7775 }
      ]
    },
    summary:
      'An end-to-end medical computer vision pipeline pairing a ResNet34 U-Net lesion segmentation stage with multi-backbone 7-class diagnosis (ConvNeXt-Tiny, EfficientNet-B3, feature heads, and ensemble averaging).',
    highlights: [
      'ResNet34 U-Net trained for 50 epochs with Focal Tversky + BCE loss crosses the 92% validation Dice target (~0.95), producing crisp boundary masks (97.08%–98.61% sample Dice).',
      'Evaluated 7 classification candidates: convnext_tiny led validation (0.8119 macro-F1, 0.8173 balanced accuracy), while ensemble averaging achieved the highest held-out test macro-F1 of 0.8296.'
    ],
    stack: ['Python', 'PyTorch', 'U-Net (ResNet34)', 'ConvNeXt-Tiny', 'EfficientNet-B3', 'Kaggle'],
    links: [
      {
        label: 'Segmentation Notebook',
        href: 'https://www.kaggle.com/code/reetiksil/skin-lesion-segmentation-pipelinev4-resnet34-50ep'
      },
      {
        label: 'Classification Notebook',
        href: 'https://www.kaggle.com/code/reetiksil/classification-stage'
      }
    ]
  },
  {
    id: 'offdp',
    num: '03',
    repoName: 'OFFDP',
    releaseRepo: 'NarayanChetri/OFFDP',
    liveUrl: null,
    title: 'OFFDP - Offline-First Field Data Platform',
    shortTitle: 'OFFDP (Census 2026)',
    role: '3-Person Group Project | Role: Backend Cloud & RBAC',
    status: 'Expo / React Native',
    accentKey: 'tertiary',
    screenshots: [],
    mobileScreens: [
      {
        src: '/projects/offdp/splash.jpg',
        title: 'Offline-First Launch',
        tag: 'Collect · Store · Sync',
        caption: 'Branded offline-first entry screen built for low-connectivity field teams.'
      },
      {
        src: '/projects/offdp/worker-dashboard.jpg',
        title: 'Field Worker Hub',
        tag: 'Surveys · Queue Status',
        caption: 'Field enumerator home showing census forms, local records, and sync readiness.'
      },
      {
        src: '/projects/offdp/census-form.jpg',
        title: 'GPS Census Form',
        tag: 'Locality · Household',
        caption: 'Structured Form 2B data capture with GPS coordinate locking and validation.'
      },
      {
        src: '/projects/offdp/cloud-sync.jpg',
        title: 'Cloud Synchronization',
        tag: 'FR-3.1 Delta Queue',
        caption: 'Two-way background queue syncing local AsyncStorage payloads to Supabase.'
      },
      {
        src: '/projects/offdp/rbac-users.jpg',
        title: 'RBAC User Management',
        tag: 'FR-1.3 Access Control',
        caption: 'Supabase-backed Supervisor & Field Worker role provisioning and management.'
      }
    ],
    summary:
      'A 3-person MCA React Native (Expo SDK 58) Digital Census platform for low-connectivity field teams, where I designed and implemented the Supabase cloud backend and Role-Based Access Control (RBAC).',
    highlights: [
      'Architected Supabase cloud tables (field_records, app_users) for two-way synchronization between offline AsyncStorage queues and cloud state.',
      'Implemented Role-Based Access Control (Supervisor vs. Field Worker) governing survey submission, approval/rejection review, and user management.'
    ],
    stack: ['Supabase', 'RBAC', 'React Native', 'Expo SDK 58', 'AsyncStorage', 'NetInfo'],
    links: [
      { label: 'GitHub Repo', href: 'https://github.com/reetiksil/OFFDP' },
      { label: 'Origin Releases', href: 'https://github.com/NarayanChetri/OFFDP/releases/latest' }
    ]
  },
  {
    id: 'anime-finder',
    num: '04',
    repoName: 'animeFinder',
    liveUrl: 'https://findmyanime.vercel.app/',
    title: 'AnimeFinder - Discovery & Streaming Lookup',
    shortTitle: 'AnimeFinder',
    role: 'Frontend Web App | React 19 & Kitsu API',
    status: 'Live on Vercel',
    accentKey: 'primary',
    screenshots: [
      {
        src: 'https://github.com/user-attachments/assets/139c1bc7-c345-4cd7-8694-4463c0bf1c28',
        caption: 'AnimeFinder - Search, Filters & Streaming Platform Detection'
      }
    ],
    summary:
      'A fast anime discovery web app built with React 19 and Vite that searches the Kitsu REST API, detects legal streaming platforms, and surfaces on-device personalized recommendations.',
    highlights: [
      'Debounced live search with sorting, genre/status filtering, and branded streaming platform detection (Crunchyroll, Netflix, Hulu, etc.).',
      'Privacy-first localStorage recommendation rail that ranks titles based on on-device search history with zero backend tracking.'
    ],
    stack: ['React 19', 'Vite', 'Tailwind CSS 4', 'Framer Motion', 'Kitsu API'],
    links: [
      { label: 'Live Site', href: 'https://findmyanime.vercel.app/' },
      { label: 'GitHub Repo', href: 'https://github.com/reetiksil/animeFinder' }
    ]
  },
  {
    id: 'art-school',
    num: '05',
    repoName: 'KrishnaPriya__Artistry',
    liveUrl: 'https://krishna-priya-artistry.vercel.app',
    title: 'Krishnapriya Artistry - Art & Craft School Site',
    shortTitle: 'Krishnapriya Artistry',
    role: 'Full-Stack Web App | Public Site + Admin Dashboard',
    status: 'Live on Vercel',
    accentKey: 'secondary',
    screenshots: [
      {
        src: '/projects/krishnapriya-artistry/hero.jpg',
        caption: 'Krishnapriya Artistry — Hero Portal, Latest Crafts & Class Registration'
      }
    ],
    summary:
      'A responsive React & Vite web application for Krishnapriya Artistry (Art & Craft Centre, Jorhat, Assam), featuring a public showcase for classes, workshops, news, and exhibition galleries alongside an administrative dashboard.',
    highlights: [
      'Public-facing portal with structured art programs, workshop schedules, and student exhibition galleries.',
      'Administrative dashboard built for staff to publish new workshops and manage showcase content dynamically.'
    ],
    stack: ['React', 'Vite', 'CSS', 'Responsive UI', 'Admin Dashboard'],
    links: [
      { label: 'Live Site', href: 'https://krishna-priya-artistry.vercel.app' },
      {
        label: 'GitHub Repo',
        href: 'https://github.com/reetiksil/KrishnaPriya__Artistry'
      }
    ]
  },
  {
    id: 'weather-assistant',
    num: '06',
    repoName: 'weather-assistant-app',
    liveUrl: null,
    title: 'Weather Assistant - Python Desktop App',
    shortTitle: 'Weather Assistant',
    role: 'Desktop App | Python, CustomTkinter & Edge-TTS',
    status: 'Complete',
    accentKey: 'tertiary',
    screenshots: [],
    summary:
      'A modular Python desktop Weather Assistant built with CustomTkinter that fetches real-time city weather via REST API and delivers voice announcements using Microsoft Edge TTS and Pygame.',
    highlights: [
      'Clean separation between CustomTkinter GUI (app.py) and weather API logic (weather_api.py) with .env credential management.',
      'Real-time temperature and condition lookup paired with natural text-to-speech playback via Edge-TTS and Pygame.'
    ],
    stack: ['Python 3', 'CustomTkinter', 'Requests', 'Edge-TTS', 'Pygame', 'python-dotenv'],
    links: [
      {
        label: 'GitHub Repo',
        href: 'https://github.com/reetiksil/weather-assistant-app'
      }
    ]
  }
];

const STACK_GROUPS = [
  {
    id: 'frontend',
    label: 'Frontend & Web',
    icon: Layers,
    accentKey: 'primary',
    description: 'Modern React & Next.js interfaces, styling, and testing.',
    items: [
      'Next.js 14',
      'React 19',
      'TypeScript',
      'JavaScript',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'Vitest & Playwright'
    ]
  },
  {
    id: 'mobile-cloud',
    label: 'Mobile & Cloud Backend',
    icon: Terminal,
    accentKey: 'tertiary',
    description: 'Offline-first mobile persistence, Supabase, and RBAC.',
    items: [
      'React Native',
      'Expo SDK 58',
      'Supabase',
      'RBAC',
      'AsyncStorage',
      'NetInfo',
      'Git & GitHub'
    ]
  },
  {
    id: 'aiml-python',
    label: 'AI / ML & Python',
    icon: BrainCircuit,
    accentKey: 'secondary',
    description: 'Medical computer vision, desktop GUI, and API integrations.',
    items: [
      'Python 3',
      'U-Net',
      'CNNs',
      'OpenCV',
      'CustomTkinter',
      'Edge-TTS & Pygame',
      'REST APIs'
    ]
  }
];

// ============================================================================
// MAIN PORTFOLIO APPLICATION
// ============================================================================

export default function App() {
  // Live Device Clock & Auto Time-Sync State
  const [liveDate, setLiveDate] = useState(() => new Date());
  const [autoTimeSync, setAutoTimeSync] = useState(true);
  const [manualMoodKey, setManualMoodKey] = useState('matcha');
  const [simulatedHour, setSimulatedHour] = useState(null);

  // Ambient Breeze, Gust, Page Roam, Reduced Motion & Audio Controls
  const [breezeMode, setBreezeMode] = useState('gentle'); // 'gentle' | 'zephyr' | 'still'
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [gustNonce, setGustNonce] = useState(0);
  const [isGusting, setIsGusting] = useState(false);
  const [pageRoamActive, setPageRoamActive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  // Navigation & UI Popovers
  const [activeNav, setActiveNav] = useState('top');
  const [moodPopoverOpen, setMoodPopoverOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Interactive Project Catalog State
  const [selectedProjectId, setSelectedProjectId] = useState('sunlit-pages');
  const [projectViewTab, setProjectViewTab] = useState('overview'); // 'overview' | 'preview'

  // Stack Filter & Contact Form
  const [stackFilter, setStackFilter] = useState('all');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactState, setContactState] = useState({
    name: '',
    email: '',
    topic: 'Internship / Job Opportunity',
    message: ''
  });
  const [messageSent, setMessageSent] = useState(false);
  const [topicMenuOpen, setTopicMenuOpen] = useState(false);

  const moodPopoverRef = useRef(null);
  const topicMenuRef = useRef(null);
  const navClickLockRef = useRef(0);
  const treeRef = useRef(null);
  const gustTimerRef = useRef(null);
  const roamTimerRef = useRef(null);

  // Listen to OS prefers-reduced-motion changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Update live device clock every 30 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveDate(new Date());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const deviceHourFloat = liveDate.getHours() + liveDate.getMinutes() / 60;
  const effectiveHourFloat = simulatedHour !== null ? simulatedHour : deviceHourFloat;

  const activeMoodKey = useMemo(() => {
    if (autoTimeSync) {
      return getMoodKeyForHour(effectiveHourFloat);
    }
    return manualMoodKey;
  }, [autoTimeSync, effectiveHourFloat, manualMoodKey]);

  const theme = MOOD_THEMES[activeMoodKey] || MOOD_THEMES.matcha;
  const seasonMeta = useMemo(() => getSeasonMetadata(liveDate), [liveDate]);

  // Extend active portfolio theme to overall browser chrome (theme-color, color-scheme, root surface)
  useEffect(() => {
    if (typeof document === 'undefined') return;
    let metaTheme = document.querySelector('meta[name="theme-color"]');
    if (!metaTheme) {
      metaTheme = document.createElement('meta');
      metaTheme.name = 'theme-color';
      document.head.appendChild(metaTheme);
    }
    metaTheme.setAttribute('content', theme.bgPrimary);
    document.documentElement.style.colorScheme = theme.isDark ? 'dark' : 'light';
    document.documentElement.style.backgroundColor = theme.bgPrimary;
    document.body.style.backgroundColor = theme.bgPrimary;
    document.body.style.color = theme.textPrimary;
  }, [theme]);

  const formattedDateStr = useMemo(() => {
    return liveDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  }, [liveDate]);

  const formattedTimeStr = useMemo(() => {
    if (simulatedHour !== null) {
      return formatHourMinuteFromFloat(simulatedHour);
    }
    return liveDate.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit'
    });
  }, [liveDate, simulatedHour]);

  // Track active section on scroll (skip briefly after clicking a nav pill)
  useEffect(() => {
    const sectionIds = ['top', 'focus', 'projects', 'stack', 'contact'];
    const handleScroll = () => {
      if (Date.now() < navClickLockRef.current) return;
      const scrollPos = window.scrollY + 220;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveNav(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close popovers & custom dropdowns on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (moodPopoverRef.current && !moodPopoverRef.current.contains(e.target)) {
        setMoodPopoverOpen(false);
      }
      if (topicMenuRef.current && !topicMenuRef.current.contains(e.target)) {
        setTopicMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMoodPopoverOpen(false);
        setTopicMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const getAccentPair = (key) => {
    if (key === 'secondary') {
      return { fg: theme.accentSecondary, bg: theme.accentSecondarySoft };
    }
    if (key === 'tertiary') {
      return { fg: theme.accentTertiary, bg: theme.accentTertiarySoft };
    }
    return { fg: theme.accentPrimary, bg: theme.accentPrimarySoft };
  };

  const selectedProject =
    PROJECTS_CATALOG.find((p) => p.id === selectedProjectId) || PROJECTS_CATALOG[0];

  const visibleStackGroups =
    stackFilter === 'all'
      ? STACK_GROUPS
      : STACK_GROUPS.filter((g) => g.id === stackFilter);

  const handleTriggerGust = () => {
    if (reducedMotion) return;
    if (breezeMode === 'still') {
      setBreezeMode('gentle');
    }
    setGustNonce((prev) => prev + 1);
    setIsGusting(true);
    setPageRoamActive(true);
    playWindGustSound(soundEnabled);
    if (gustTimerRef.current) clearTimeout(gustTimerRef.current);
    if (roamTimerRef.current) clearTimeout(roamTimerRef.current);
    gustTimerRef.current = setTimeout(() => {
      setIsGusting(false);
    }, 2400);
    roamTimerRef.current = setTimeout(() => {
      setPageRoamActive(false);
    }, 16000);
  };

  useEffect(() => {
    return () => {
      if (gustTimerRef.current) clearTimeout(gustTimerRef.current);
      if (roamTimerRef.current) clearTimeout(roamTimerRef.current);
    };
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('reetiksil100@gmail.com');
    setCopiedEmail(true);
    playSereneChime(soundEnabled, 'spark');
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const name = contactState.name.trim();
    const email = contactState.email.trim();
    const message = contactState.message.trim();
    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`[Portfolio] ${contactState.topic} - ${name}`);
    const body = encodeURIComponent(
      `${message}\n\n---\nFrom: ${name}\nReply-To: ${email}`
    );
    window.location.href = `mailto:reetiksil100@gmail.com?subject=${subject}&body=${body}`;

    setMessageSent(true);
    playSereneChime(soundEnabled, 'chime');
    setTimeout(() => {
      setContactState({
        name: '',
        email: '',
        topic: 'Internship / Job Opportunity',
        message: ''
      });
    }, 300);
  };

  const navItems = [
    { id: 'top', label: 'Overview' },
    { id: 'focus', label: 'Focus' },
    { id: 'projects', label: 'Projects' },
    { id: 'stack', label: 'Stack' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <div
      style={{
        backgroundColor: theme.bgPrimary,
        color: theme.textPrimary
      }}
      className="min-h-screen relative transition-colors duration-700 font-sans antialiased selection:bg-emerald-200 selection:text-emerald-950"
    >
      {/* Typography & Seamless Theme-Synced Scrollbars */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@500;600;700;800&display=swap');
        html {
          scroll-behavior: smooth;
          scrollbar-width: thin;
          scrollbar-color: ${theme.isDark ? 'rgba(163, 184, 174, 0.28)' : 'rgba(99, 112, 105, 0.24)'} ${theme.bgPrimary};
        }
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background-color: ${theme.bgPrimary};
        }
        h1, h2, h3, h4 {
          font-family: 'Outfit', 'Inter', -apple-system, sans-serif;
        }
        .font-mono {
          font-family: 'JetBrains Mono', monospace;
        }
        * {
          scrollbar-width: thin;
          scrollbar-color: ${theme.isDark ? 'rgba(163, 184, 174, 0.28)' : 'rgba(99, 112, 105, 0.24)'} transparent;
        }
        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: ${theme.isDark ? 'rgba(163, 184, 174, 0.26)' : 'rgba(99, 112, 105, 0.22)'};
          border-radius: 9999px;
          transition: background-color 0.2s ease;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: ${theme.accentPrimary};
        }
        ::-webkit-scrollbar-button {
          display: none;
          width: 0;
          height: 0;
        }
        ::-webkit-scrollbar-corner {
          background: transparent;
        }
      `}</style>

      {/* Ambient Canvas, Left Margin Tree & Creatures */}
      <CalmBreezeCanvas
        theme={theme}
        breezeMode={breezeMode}
        gustNonce={gustNonce}
        pageRoamActive={pageRoamActive}
        treeRef={treeRef}
        reducedMotion={reducedMotion}
      />
      <AmbientLeftTree
        theme={theme}
        breezeMode={breezeMode}
        isGusting={isGusting}
        reducedMotion={reducedMotion}
        treeRef={treeRef}
      />
      <InteractiveCreaturesLayer
        theme={theme}
        soundEnabled={soundEnabled}
        breezeMode={breezeMode}
        gustNonce={gustNonce}
        pageRoamActive={pageRoamActive}
        treeRef={treeRef}
        reducedMotion={reducedMotion}
      />

      {/* =====================================================================
          SLIM FLOATING PILL NAVBAR
      ===================================================================== */}
      <header className="sticky top-4 z-50 px-3 sm:px-6 pointer-events-none">
        <div className="max-w-5xl mx-auto">
          <div
            style={{
              backgroundColor: theme.isDark
                ? 'rgba(35, 49, 45, 0.88)'
                : 'rgba(255, 255, 255, 0.88)',
              borderColor: theme.border
            }}
            className="pointer-events-auto w-full rounded-full backdrop-blur-md border ring-1 ring-black/5 shadow-sm px-3 sm:px-4 py-1.5 flex items-center justify-between gap-2 transition-colors duration-700"
          >
            {/* Brand */}
            <a
              href="#top"
              onClick={() => {
                navClickLockRef.current = Date.now() + 800;
                setActiveNav('top');
              }}
              className="flex items-center gap-2.5 pl-0.5 pr-2 py-0.5 rounded-full shrink-0"
            >
              <div
                style={{ borderColor: theme.border }}
                className="w-8 h-8 rounded-full overflow-hidden border shrink-0"
              >
                <img
                  src={avatarLogo}
                  alt="Reetik Sil"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-bold text-xs sm:text-sm tracking-tight whitespace-nowrap">
                Reetik Sil
              </span>
            </a>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-0.5">
              {navItems.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => {
                      navClickLockRef.current = Date.now() + 800;
                      setActiveNav(item.id);
                    }}
                    style={{
                      color: isActive ? theme.accentPrimary : theme.textMuted
                    }}
                    className="relative px-3 py-1.5 rounded-full text-xs font-semibold transition-colors"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={SMOOTH_SPRING}
                        style={{ backgroundColor: theme.accentPrimarySoft }}
                        className="absolute inset-0 rounded-full -z-10"
                      />
                    )}
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Right Controls: Theme/Time Switcher, Breeze/Audio, Resume */}
            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              {/* Time-Synced Mood Popover */}
              <div className="relative" ref={moodPopoverRef}>
                <button
                  type="button"
                  onClick={() => setMoodPopoverOpen(!moodPopoverOpen)}
                  style={{
                    backgroundColor: theme.bgPrimary,
                    borderColor: theme.border,
                    color: theme.textPrimary
                  }}
                  className="px-2 sm:px-2.5 py-1.5 rounded-full border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                  title="Switch theme or preview time of day"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: theme.swatch }}
                  />
                  <span className="hidden sm:inline truncate max-w-[115px]">
                    {autoTimeSync ? formattedTimeStr : theme.label.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-3 h-3 opacity-60" />
                </button>

                <AnimatePresence>
                  {moodPopoverOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={SMOOTH_SPRING}
                      style={{
                        backgroundColor: theme.surfaceElevated,
                        borderColor: theme.border,
                        color: theme.textPrimary
                      }}
                      className="fixed inset-x-3 top-20 sm:inset-x-auto sm:top-auto sm:absolute sm:right-0 sm:mt-2.5 sm:w-80 rounded-3xl border ring-1 ring-black/10 shadow-xl p-3.5 z-50 space-y-3"
                    >
                      <div
                        style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                        className="p-3 rounded-2xl border space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 text-xs font-bold">
                            <Clock className="w-3.5 h-3.5" style={{ color: theme.accentPrimary }} />
                            <span>Device Time Sync</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const next = !autoTimeSync;
                              setAutoTimeSync(next);
                              if (next) setSimulatedHour(null);
                              playSereneChime(soundEnabled, 'spark');
                            }}
                            style={{
                              backgroundColor: autoTimeSync
                                ? theme.accentPrimary
                                : theme.border,
                              color: autoTimeSync ? '#FFFFFF' : theme.textMuted
                            }}
                            className="px-2.5 py-0.5 rounded-full text-[10px] font-bold transition cursor-pointer"
                          >
                            {autoTimeSync ? 'Auto ON' : 'Manual'}
                          </button>
                        </div>

                        <div
                          style={{ color: theme.textMuted }}
                          className="text-[11px] flex items-center justify-between font-mono"
                        >
                          <span>
                            {formattedDateStr} • {formattedTimeStr}
                          </span>
                          <span>
                            {seasonMeta.emoji} {seasonMeta.season}
                          </span>
                        </div>

                        <div className="pt-1 space-y-1">
                          <div className="flex items-center justify-between text-[10px]">
                            <span style={{ color: theme.textMuted }}>
                              Time-Travel Preview:
                            </span>
                            {simulatedHour !== null && (
                              <button
                                type="button"
                                onClick={() => {
                                  setSimulatedHour(null);
                                  setAutoTimeSync(true);
                                }}
                                style={{ color: theme.accentPrimary }}
                                className="font-semibold underline cursor-pointer"
                              >
                                Reset to Live
                              </button>
                            )}
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="23.75"
                            step="0.25"
                            value={effectiveHourFloat}
                            onChange={(e) => {
                              setAutoTimeSync(true);
                              setSimulatedHour(parseFloat(e.target.value));
                            }}
                            className="w-full accent-emerald-600 cursor-pointer h-1.5 rounded-lg"
                          />
                        </div>
                      </div>

                      <div className="space-y-1 max-h-56 overflow-y-auto pr-1.5">
                        <div
                          style={{ color: theme.textMuted }}
                          className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                        >
                          6 Atmospheric Palettes
                        </div>
                        {Object.values(MOOD_THEMES).map((m) => {
                          const selected = activeMoodKey === m.id;
                          return (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => {
                                setAutoTimeSync(false);
                                setSimulatedHour(null);
                                setManualMoodKey(m.id);
                                playSereneChime(soundEnabled, 'spark');
                              }}
                              style={{
                                backgroundColor: selected ? m.accentPrimarySoft : 'transparent',
                                color: selected ? m.accentPrimary : theme.textPrimary
                              }}
                              className="w-full px-3 py-2 rounded-2xl text-left text-xs flex items-center justify-between transition cursor-pointer hover:opacity-90"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span
                                  className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/10"
                                  style={{ backgroundColor: m.swatch }}
                                />
                                <div className="min-w-0">
                                  <div className="font-semibold leading-tight truncate">
                                    {m.label}
                                  </div>
                                  <div
                                    style={{ color: theme.textMuted }}
                                    className="text-[10px] truncate"
                                  >
                                    {m.timeRangeLabel} • {m.periodName}
                                  </div>
                                </div>
                              </div>
                              {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>

                      {/* Ambient Wind & Motion Toggle */}
                      <div
                        style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                        className="p-2.5 rounded-2xl border space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider px-1">
                          <span style={{ color: theme.textMuted }}>Ambient Motion</span>
                          {reducedMotion && (
                            <span style={{ color: theme.accentSecondary }}>Reduced Motion OS</span>
                          )}
                        </div>
                        <div className="grid grid-cols-3 gap-1">
                          {[
                            { id: 'gentle', label: 'Gentle' },
                            { id: 'zephyr', label: 'Zephyr' },
                            { id: 'still', label: 'Paused' }
                          ].map((mode) => {
                            const active = breezeMode === mode.id;
                            return (
                              <button
                                key={mode.id}
                                type="button"
                                onClick={() => setBreezeMode(mode.id)}
                                style={{
                                  backgroundColor: active ? theme.accentPrimary : 'transparent',
                                  color: active
                                    ? theme.isDark
                                      ? '#141E1B'
                                      : '#FFFFFF'
                                    : theme.textMuted
                                }}
                                className="py-1 rounded-xl text-[11px] font-semibold transition cursor-pointer"
                              >
                                {mode.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Breeze Gust Trigger Button */}
              <button
                type="button"
                onClick={handleTriggerGust}
                style={{
                  backgroundColor:
                    isGusting || breezeMode !== 'still'
                      ? theme.accentPrimarySoft
                      : theme.bgPrimary,
                  color:
                    isGusting || breezeMode !== 'still'
                      ? theme.accentPrimary
                      : theme.textMuted,
                  borderColor: isGusting ? theme.accentPrimary : theme.border
                }}
                className={`w-8 h-8 rounded-full border flex items-center justify-center transition cursor-pointer ${
                  isGusting ? 'scale-110' : ''
                }`}
                title="Send a gentle wind gust from the tree (use theme menu to pause ambient motion)"
                aria-label="Send a gentle wind gust from the tree"
              >
                <Wind className={`w-3.5 h-3.5 ${isGusting ? 'animate-pulse' : ''}`} />
              </button>

              {/* Subtle Audio Toggle */}
              <button
                type="button"
                onClick={() => {
                  const next = !soundEnabled;
                  setSoundEnabled(next);
                  if (next) playSereneChime(true, 'chime');
                }}
                style={{
                  backgroundColor: soundEnabled ? theme.accentSecondarySoft : theme.bgPrimary,
                  color: soundEnabled ? theme.accentSecondary : theme.textMuted,
                  borderColor: theme.border
                }}
                className="w-8 h-8 rounded-full border flex items-center justify-center transition cursor-pointer"
                title={soundEnabled ? 'Mute UI chimes' : 'Enable UI chimes'}
                aria-label={soundEnabled ? 'Mute UI chimes' : 'Enable UI chimes'}
              >
                {soundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5" />
                )}
              </button>

              {/* Resume Button */}
              <button
                type="button"
                onClick={() => {
                  setResumeOpen(true);
                  playSereneChime(soundEnabled, 'spark');
                }}
                style={{
                  backgroundColor: theme.accentPrimary,
                  color: theme.isDark ? '#141E1B' : '#FFFFFF'
                }}
                className="hidden sm:flex px-3.5 py-1.5 rounded-full text-xs font-semibold items-center gap-1.5 hover:opacity-95 transition cursor-pointer"
              >
                <span>Resume</span>
                <Download className="w-3 h-3" />
              </button>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                onClick={() => setMobileNavOpen(!mobileNavOpen)}
                style={{
                  backgroundColor: theme.bgPrimary,
                  borderColor: theme.border
                }}
                className="md:hidden p-2 rounded-full border cursor-pointer"
                aria-label="Toggle Menu"
              >
                {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileNavOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={SMOOTH_SPRING}
              style={{
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.border
              }}
              className="pointer-events-auto md:hidden max-w-md mx-auto mt-2 rounded-3xl backdrop-blur-md border ring-1 ring-black/5 shadow-lg p-5 space-y-4"
            >
              <div className="grid grid-cols-2 gap-2">
                {navItems.map((item) => {
                  const active = activeNav === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => {
                        setActiveNav(item.id);
                        setMobileNavOpen(false);
                      }}
                      style={{
                        backgroundColor: active ? theme.accentPrimarySoft : theme.bgPrimary,
                        color: active ? theme.accentPrimary : theme.textPrimary,
                        borderColor: theme.border
                      }}
                      className="px-3.5 py-2.5 rounded-2xl border text-xs font-semibold"
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  setResumeOpen(true);
                }}
                style={{
                  backgroundColor: theme.accentPrimary,
                  color: theme.isDark ? '#141E1B' : '#FFFFFF'
                }}
                className="w-full py-2.5 rounded-2xl font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>View Resume Snapshot</span>
                <Download className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* =====================================================================
          ASYMMETRIC SPLIT HERO SECTION (FULL-WIDTH ATMOSPHERIC BACKDROP)
      ===================================================================== */}
      <section
        id="top"
        className="relative z-20 w-full overflow-hidden min-h-[calc(100vh-5.5rem)] flex items-center py-12 sm:py-16"
      >
        {/* Full-Width Subtle Atmospheric Backdrop */}
        <div
          style={{
            background: `radial-gradient(circle at 18% 30%, ${theme.accentPrimarySoft}, transparent 52%), radial-gradient(circle at 84% 62%, ${theme.accentSecondarySoft}, transparent 52%)`
          }}
          className="absolute inset-0 opacity-50 pointer-events-none -z-10"
        />

        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Editorial Column */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={GENTLE_SPRING}
              className="lg:col-span-7 space-y-7"
            >
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMoodPopoverOpen(true)}
                  style={{
                    backgroundColor: theme.accentPrimarySoft,
                    color: theme.accentPrimary
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer hover:opacity-90 transition"
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: theme.accentPrimary }}
                  />
                  <span>
                    {theme.label} {'\u2022'} {formattedTimeStr}
                  </span>
                </button>

                <span
                  style={{ color: theme.textMuted }}
                  className="text-xs font-bold tracking-wider uppercase"
                >
                  MCA {'\u00B7'} TEZPUR UNIVERSITY
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.12] tracking-tight">
                Hello, I&apos;m Reetik.
                <span
                  style={{ color: theme.accentPrimary }}
                  className="block text-2xl sm:text-4xl font-bold mt-2"
                >
                  Exploring the art of software engineering.
                </span>
              </h1>

              <p
                style={{ color: theme.textMuted }}
                className="text-base sm:text-lg leading-relaxed max-w-xl"
              >
                Currently pursuing my MCA at Tezpur University. I enjoy exploring different areas of software engineering, from web and mobile applications to computer vision.
              </p>

              {/* Focus Area Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {[
                  'Full-Stack Development',
                  'Mobile/Web Applications',
                  'Computer Vision'
                ].map((area) => (
                  <span
                    key={area}
                    style={{
                      backgroundColor: theme.surface,
                      borderColor: theme.border,
                      color: theme.textPrimary
                    }}
                    className="px-3.5 py-1.5 rounded-full border text-xs font-semibold shadow-2xs"
                  >
                    {area}
                  </span>
                ))}
              </div>

              {/* Primary Actions & Direct Links */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#projects"
                  style={{
                    backgroundColor: theme.accentPrimary,
                    color: theme.isDark ? '#141E1B' : '#FFFFFF'
                  }}
                  className="px-6 py-3.5 rounded-full font-semibold text-sm shadow-xs hover:opacity-95 transition flex items-center gap-2"
                >
                  <span>View Projects</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href="#contact"
                  style={{
                    backgroundColor: theme.surface,
                    borderColor: theme.border,
                    color: theme.textPrimary
                  }}
                  className="px-6 py-3.5 rounded-full border ring-1 ring-black/5 font-semibold text-sm hover:shadow-xs transition"
                >
                  Get in Touch
                </a>

                <div className="flex items-center gap-2.5 sm:ml-2">
                  {[
                    {
                      icon: Github,
                      label: 'GitHub',
                      href: 'https://github.com/reetiksil',
                      external: true
                    },
                    {
                      icon: Linkedin,
                      label: 'LinkedIn',
                      href: 'https://www.linkedin.com/in/reetik-sil-0b2196369/',
                      external: true
                    },
                    {
                      icon: Mail,
                      label: 'Email',
                      href: 'mailto:reetiksil100@gmail.com',
                      external: false
                    }
                  ].map((s) => {
                    const IconComp = s.icon;
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target={s.external ? '_blank' : undefined}
                        rel={s.external ? 'noopener noreferrer' : undefined}
                        title={s.label}
                        aria-label={s.label}
                        style={{
                          backgroundColor: theme.surface,
                          borderColor: theme.border,
                          color: theme.textPrimary
                        }}
                        className="w-11 h-11 rounded-full border ring-1 ring-black/5 flex items-center justify-center hover:opacity-80 transition"
                      >
                        <IconComp className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Right Serene Workspace Anchor */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={GENTLE_SPRING}
              className="lg:col-span-5"
            >
              <SereneWorkspaceIllustration theme={theme} breezeMode={breezeMode} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CURRENTLY FOCUSED ON (EDITORIAL 3-COLUMN STRIP)
      ===================================================================== */}
      <section
        id="focus"
        style={{ backgroundColor: theme.bgSecondary, borderColor: theme.border }}
        className="relative z-20 py-14 border-y transition-colors duration-700"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <span
                style={{ color: theme.accentPrimary }}
                className="text-xs font-semibold uppercase tracking-wider"
              >
                Currently Focused On
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
                Core Engineering Areas
              </h2>
            </div>
            <p style={{ color: theme.textMuted }} className="text-xs sm:text-sm max-w-md">
              Where I spend most of my time building, learning, and shipping software.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Layers,
                title: 'Full-Stack Web Development',
                tag: 'Next.js • React • TypeScript',
                accentKey: 'primary',
                desc: 'Building responsive, accessible web applications and admin dashboards with Tailwind CSS, Framer Motion, and automated testing (Vitest & Playwright).'
              },
              {
                icon: RefreshCw,
                title: 'Mobile & Cloud Backend',
                tag: 'React Native • Supabase • RBAC',
                accentKey: 'tertiary',
                desc: 'Designing offline-first mobile data flows with AsyncStorage, connectivity-aware sync, and role-based access control backed by Supabase.'
              },
              {
                icon: BrainCircuit,
                title: 'Computer Vision & Python',
                tag: 'Python • U-Net • OpenCV',
                accentKey: 'secondary',
                desc: 'Applying deep learning for biomedical image segmentation and classification alongside modular Python desktop utilities.'
              }
            ].map((item) => {
              const IconComp = item.icon;
              const accent = getAccentPair(item.accentKey);
              return (
                <div
                  key={item.title}
                  style={{
                    backgroundColor: theme.surface,
                    borderColor: theme.border
                  }}
                  className="p-6 rounded-3xl border ring-1 ring-black/5 shadow-2xs space-y-3 transition-colors duration-700"
                >
                  <div className="flex items-center justify-between">
                    <div
                      style={{ backgroundColor: accent.bg, color: accent.fg }}
                      className="w-10 h-10 rounded-2xl flex items-center justify-center"
                    >
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span
                      style={{ color: accent.fg }}
                      className="text-[11px] font-mono font-semibold"
                    >
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold">{item.title}</h3>
                  <p style={{ color: theme.textMuted }} className="text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          PROJECT CATALOG (SCROLLABLE INDEX + OVERVIEW / LIVE VIEW / REPO)
      ===================================================================== */}
      <section id="projects" className="relative z-20 py-20 max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="space-y-1.5 max-w-xl">
            <span
              style={{ color: theme.accentPrimary }}
              className="text-xs font-semibold uppercase tracking-wider"
            >
              Project Catalog
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              My Works
            </h2>
          </div>
          <p style={{ color: theme.textMuted }} className="text-xs sm:text-sm max-w-md">
            Browse projects on the left to inspect screenshots, live deployments, or source repositories.
          </p>
        </div>

        <div className="space-y-6">
          {/* Top Compact Project Selector Grid (Zero Empty Space) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {PROJECTS_CATALOG.map((project) => {
              const isSelected = project.id === selectedProject.id;
              const accent = getAccentPair(project.accentKey);
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    setSelectedProjectId(project.id);
                    if (projectViewTab === 'live' && !project.liveUrl) {
                      setProjectViewTab('overview');
                    }
                    playSereneChime(soundEnabled, 'spark');
                  }}
                  style={{
                    backgroundColor: isSelected ? theme.surface : theme.bgSecondary,
                    borderColor: isSelected ? accent.fg : theme.border
                  }}
                  className="text-left p-3.5 rounded-2xl border ring-1 ring-black/5 transition-all cursor-pointer space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      style={{ backgroundColor: accent.bg, color: accent.fg }}
                      className="px-2 py-0.5 rounded-full font-mono text-[10px] font-bold"
                    >
                      {project.num}
                    </span>
                    <ChevronRight
                      className="w-3.5 h-3.5 shrink-0 transition-transform"
                      style={{
                        color: isSelected ? accent.fg : theme.textMuted,
                        transform: isSelected ? 'translateX(2px)' : 'none'
                      }}
                    />
                  </div>
                  <div className="text-xs font-bold leading-snug line-clamp-1">
                    {project.shortTitle}
                  </div>
                  <div style={{ color: theme.textMuted }} className="text-[10px] font-mono truncate">
                    {project.status}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Full-Width Balanced Featured Project Detail Card */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedProject.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={SMOOTH_SPRING}
                style={{
                  backgroundColor: theme.surface,
                  borderColor: theme.border
                }}
                className="rounded-3xl border ring-1 ring-black/5 p-6 sm:p-8 shadow-xs space-y-6 transition-colors duration-700"
              >
                {/* Detail Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={{
                          backgroundColor: getAccentPair(selectedProject.accentKey).bg,
                          color: getAccentPair(selectedProject.accentKey).fg
                        }}
                        className="px-3 py-1 rounded-full text-xs font-bold"
                      >
                        {selectedProject.status}
                      </span>
                      <span style={{ color: theme.textMuted }} className="text-xs font-medium">
                        {selectedProject.role}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                      {selectedProject.title}
                    </h3>
                  </div>

                  {/* Overview / Live Preview / Repository Switcher + Release Download */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0 self-start">
                    <div
                      style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                      className="p-1 rounded-full border inline-flex items-center gap-1"
                    >
                      {[
                        { id: 'overview', label: 'Overview' },
                        ...(selectedProject.liveUrl
                          ? [{ id: 'live', label: 'Live View', icon: Globe }]
                          : []),
                        selectedProject.kaggleNotebooks
                          ? { id: 'repo', label: 'Kaggle Notebooks', icon: BookOpen }
                          : { id: 'repo', label: 'Repository', icon: Github }
                      ].map((tab) => {
                        const active = projectViewTab === tab.id;
                        const IconComp = tab.icon;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                              setProjectViewTab(tab.id);
                              playSereneChime(soundEnabled, 'spark');
                            }}
                            style={{
                              color: active
                                ? theme.isDark
                                  ? '#141E1B'
                                  : '#FFFFFF'
                                : theme.textMuted
                            }}
                            className="relative px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer z-10"
                          >
                            {active && (
                              <motion.span
                                layoutId="projectTabPill"
                                transition={SMOOTH_SPRING}
                                style={{ backgroundColor: theme.accentPrimary }}
                                className="absolute inset-0 rounded-full -z-10"
                              />
                            )}
                            {IconComp && <IconComp className="w-3 h-3" />}
                            <span>{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {selectedProject.releaseRepo && (
                      <LatestReleaseDownloadButton
                        repo={selectedProject.releaseRepo}
                        theme={theme}
                        variant="solid"
                      />
                    )}
                  </div>
                </div>

                {/* Tab Content */}
                <AnimatePresence mode="wait">
                  {projectViewTab === 'overview' && (() => {
                    const hasMedia =
                      (selectedProject.screenshots && selectedProject.screenshots.length > 0) ||
                      (selectedProject.mobileScreens && selectedProject.mobileScreens.length > 0);

                    const detailsContent = (
                      <div className={hasMedia ? 'lg:col-span-6 space-y-4' : 'space-y-4'}>
                        <p
                          style={{ color: theme.textMuted }}
                          className="text-sm leading-relaxed"
                        >
                          {selectedProject.summary}
                        </p>

                        <div
                          style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                          className="p-4 rounded-2xl border space-y-2"
                        >
                          <div className="text-[11px] font-bold uppercase tracking-wider opacity-75">
                            Key Engineering Highlights
                          </div>
                          <ul style={{ color: theme.textMuted }} className="space-y-1.5 text-xs">
                            {selectedProject.highlights.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-2">
                                <span
                                  style={{
                                    color: getAccentPair(selectedProject.accentKey).fg
                                  }}
                                  className="font-bold mt-0.5"
                                >
                                  {'\u2022'}
                                </span>
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {selectedProject.stack.map((tag) => (
                            <span
                              key={tag}
                              style={{
                                backgroundColor: theme.bgPrimary,
                                borderColor: theme.border,
                                color: theme.textPrimary
                              }}
                              className="px-2.5 py-1 rounded-xl border text-[11px] font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {selectedProject.links.length > 0 && (
                          <div
                            style={{ borderColor: theme.border }}
                            className="pt-3 border-t flex flex-wrap items-center gap-2"
                          >
                            {selectedProject.links.map((link) => (
                              <a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  backgroundColor: theme.bgPrimary,
                                  borderColor: theme.border,
                                  color: theme.textPrimary
                                }}
                                className="px-3.5 py-1.5 rounded-full border text-xs font-semibold flex items-center gap-1.5 hover:opacity-80 transition"
                              >
                                <span>{link.label}</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    );

                    return (
                      <motion.div
                        key="overview"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={SMOOTH_SPRING}
                        className="space-y-6"
                      >
                        {hasMedia ? (
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                            <div className="lg:col-span-6">
                              <ProjectScreenshotCarousel
                                key={selectedProject.id}
                                project={selectedProject}
                                theme={theme}
                              />
                            </div>
                            {detailsContent}
                          </div>
                        ) : (
                          detailsContent
                        )}

                        {selectedProject.comparisonTable && (
                          <ProjectComparisonTable
                            comparison={selectedProject.comparisonTable}
                            theme={theme}
                          />
                        )}
                      </motion.div>
                    );
                  })()}

                  {projectViewTab === 'live' && (
                    <motion.div
                      key="live"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={SMOOTH_SPRING}
                    >
                      <ProjectLivePreview project={selectedProject} theme={theme} />
                    </motion.div>
                  )}

                  {projectViewTab === 'repo' && (
                    <motion.div
                      key="repo"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={SMOOTH_SPRING}
                    >
                      {selectedProject.kaggleNotebooks ? (
                        <ProjectKaggleViewer
                          key={selectedProject.id}
                          project={selectedProject}
                          theme={theme}
                        />
                      ) : (
                        <ProjectRepoViewer
                          key={selectedProject.id}
                          project={selectedProject}
                          theme={theme}
                        />
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =====================================================================
          TECHNICAL STACK & DELIVERY WORKFLOW
      ===================================================================== */}
      <section
        id="stack"
        style={{ backgroundColor: theme.bgSecondary, borderColor: theme.border }}
        className="relative z-20 py-20 border-t transition-colors duration-700"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span
                style={{ color: theme.accentPrimary }}
                className="text-xs font-semibold uppercase tracking-wider"
              >
                Technical Stack
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                Tools &amp; Delivery Workflow
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div
              style={{ backgroundColor: theme.surface, borderColor: theme.border }}
              className="p-1 rounded-full border ring-1 ring-black/5 inline-flex flex-wrap gap-1 self-start"
            >
              {[
                { id: 'all', label: 'All' },
                { id: 'frontend', label: 'Frontend & Web' },
                { id: 'mobile-cloud', label: 'Mobile & Cloud' },
                { id: 'aiml-python', label: 'AI / ML & Python' }
              ].map((tab) => {
                const active = stackFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setStackFilter(tab.id);
                      playSereneChime(soundEnabled, 'spark');
                    }}
                    style={{
                      backgroundColor: active ? theme.accentPrimary : 'transparent',
                      color: active ? (theme.isDark ? '#141E1B' : '#FFFFFF') : theme.textPrimary
                    }}
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer"
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Categorized Pill Cards */}
          <motion.div
            layout
            transition={SMOOTH_SPRING}
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {visibleStackGroups.map((group) => {
              const IconComp = group.icon;
              const accent = getAccentPair(group.accentKey);
              return (
                <motion.div
                  layout
                  key={group.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={SMOOTH_SPRING}
                  style={{ backgroundColor: theme.surface, borderColor: theme.border }}
                  className="p-6 rounded-3xl border ring-1 ring-black/5 shadow-2xs space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <div
                      style={{ backgroundColor: accent.bg, color: accent.fg }}
                      className="w-9 h-9 rounded-2xl flex items-center justify-center shrink-0"
                    >
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold">{group.label}</h3>
                      <p style={{ color: theme.textMuted }} className="text-[11px]">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        style={{
                          backgroundColor: theme.bgPrimary,
                          borderColor: theme.border,
                          color: theme.textPrimary
                        }}
                        className="px-3 py-1.5 rounded-xl border text-xs font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Compact 4-Stage Engineering Workflow */}
          <div
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            className="rounded-3xl border ring-1 ring-black/5 p-5 sm:p-6 shadow-2xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2 text-xs font-bold">
                <Terminal className="w-4 h-4" style={{ color: theme.accentPrimary }} />
                <span>How I Build &amp; Ship Software</span>
              </div>
              <span
                style={{
                  backgroundColor: theme.accentPrimarySoft,
                  color: theme.accentPrimary
                }}
                className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold"
              >
                practical &amp; maintainable
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                {
                  step: '01. Design & Modeling',
                  tech: 'Schema • Offline State',
                  desc: 'Structure local storage, roles, and API contracts early'
                },
                {
                  step: '02. Core Implementation',
                  tech: 'Next.js • React • RN • Python',
                  desc: 'Clean modular components and preprocessing pipelines'
                },
                {
                  step: '03. App Packaging',
                  tech: 'Vite • Next.js • Expo EAS',
                  desc: 'Optimized web bundles and installable mobile builds'
                },
                {
                  step: '04. Device Verification',
                  tech: 'Unit Tests • Real Devices',
                  desc: 'Validate offline sync, UI states, and edge cases'
                }
              ].map((stage) => (
                <div
                  key={stage.step}
                  style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                  className="p-3.5 rounded-2xl border space-y-1"
                >
                  <div
                    style={{ color: theme.accentPrimary }}
                    className="font-mono text-[11px] font-bold"
                  >
                    {stage.step}
                  </div>
                  <div className="text-xs font-bold">{stage.tech}</div>
                  <div style={{ color: theme.textMuted }} className="text-[11px]">
                    {stage.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CONTACT SECTION
      ===================================================================== */}
      <section id="contact" className="relative z-20 py-20 max-w-6xl mx-auto px-4 sm:px-8">
        <div
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="rounded-3xl border ring-1 ring-black/5 p-7 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-10 items-start transition-colors duration-700"
        >
          {/* Left Direct Links */}
          <div className="lg:col-span-5 space-y-5">
            <span
              style={{
                backgroundColor: theme.accentSecondarySoft,
                color: theme.accentSecondary
              }}
              className="px-3 py-1 rounded-full text-xs font-semibold inline-block"
            >
              Open to Software &amp; Cloud/DevOps Internships
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
              Let&apos;s connect and build something useful.
            </h2>

            <p style={{ color: theme.textMuted }} className="text-sm leading-relaxed">
              If you&apos;re hiring for software engineering or cloud/DevOps internships, collaborating on React Native or Android apps, or working on computer vision, feel free to reach out.
            </p>

            <div className="space-y-2.5 pt-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  style={{
                    backgroundColor: theme.bgPrimary,
                    borderColor: theme.border,
                    color: theme.textPrimary
                  }}
                  className="px-4 py-2.5 rounded-2xl border text-xs sm:text-sm font-semibold flex items-center gap-2.5 hover:opacity-90 transition cursor-pointer"
                >
                  <Mail className="w-4 h-4" style={{ color: theme.accentPrimary }} />
                  <span className="font-mono">reetiksil100@gmail.com</span>
                  {copiedEmail ? (
                    <Check className="w-4 h-4" style={{ color: theme.accentPrimary }} />
                  ) : (
                    <Copy className="w-3.5 h-3.5 opacity-60" />
                  )}
                </button>
                {copiedEmail && (
                  <span
                    style={{ color: theme.accentPrimary }}
                    className="text-xs font-semibold"
                  >
                    Copied!
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href="mailto:reetiksil100@gmail.com"
                  style={{
                    backgroundColor: theme.bgPrimary,
                    borderColor: theme.border,
                    color: theme.textPrimary
                  }}
                  className="px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 hover:opacity-85 transition"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Directly</span>
                </a>
                <a
                  href="https://github.com/reetiksil"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    backgroundColor: theme.bgPrimary,
                    borderColor: theme.border,
                    color: theme.textPrimary
                  }}
                  className="px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 hover:opacity-85 transition"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/reetik-sil-0b2196369/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    backgroundColor: theme.bgPrimary,
                    borderColor: theme.border,
                    color: theme.textPrimary
                  }}
                  className="px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 hover:opacity-85 transition"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Message Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold block mb-1.5">Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Alex Rivera"
                    value={contactState.name}
                    onChange={(e) => setContactState({ ...contactState, name: e.target.value })}
                    style={{
                      backgroundColor: theme.bgPrimary,
                      borderColor: theme.border,
                      color: theme.textPrimary
                    }}
                    className="w-full px-4 py-2.5 rounded-2xl border text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold block mb-1.5">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={contactState.email}
                    onChange={(e) => setContactState({ ...contactState, email: e.target.value })}
                    style={{
                      backgroundColor: theme.bgPrimary,
                      borderColor: theme.border,
                      color: theme.textPrimary
                    }}
                    className="w-full px-4 py-2.5 rounded-2xl border text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="relative" ref={topicMenuRef}>
                <label className="text-xs font-semibold block mb-1.5">Topic</label>
                <button
                  type="button"
                  onClick={() => setTopicMenuOpen(!topicMenuOpen)}
                  aria-haspopup="listbox"
                  aria-expanded={topicMenuOpen}
                  style={{
                    backgroundColor: theme.bgPrimary,
                    borderColor: topicMenuOpen ? theme.accentPrimary : theme.border,
                    color: theme.textPrimary
                  }}
                  className="w-full px-4 py-2.5 rounded-2xl border text-xs sm:text-sm flex items-center justify-between gap-2 text-left transition-colors cursor-pointer focus:outline-none"
                >
                  <span className="truncate">{contactState.topic}</span>
                  <ChevronDown
                    className="w-4 h-4 shrink-0 opacity-65 transition-transform duration-200"
                    style={{
                      transform: topicMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                    }}
                  />
                </button>

                <AnimatePresence>
                  {topicMenuOpen && (
                    <motion.div
                      role="listbox"
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={SMOOTH_SPRING}
                      style={{
                        backgroundColor: theme.surfaceElevated,
                        borderColor: theme.border,
                        color: theme.textPrimary
                      }}
                      className="absolute left-0 right-0 mt-2 rounded-2xl border ring-1 ring-black/10 shadow-xl p-1.5 z-40 space-y-1"
                    >
                      {[
                        'Internship / Job Opportunity',
                        'Project Collaboration',
                        'Freelance / Consulting Inquiry',
                        'General Question / Networking'
                      ].map((option) => {
                        const selected = contactState.topic === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onClick={() => {
                              setContactState({ ...contactState, topic: option });
                              setTopicMenuOpen(false);
                              playSereneChime(soundEnabled, 'spark');
                            }}
                            style={{
                              backgroundColor: selected
                                ? theme.accentPrimarySoft
                                : 'transparent',
                              color: selected ? theme.accentPrimary : theme.textPrimary
                            }}
                            className="w-full px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer hover:opacity-90"
                          >
                            <span className="truncate">{option}</span>
                            {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1.5">Message</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Share a quick note about your team, role, or project..."
                  value={contactState.message}
                  onChange={(e) => setContactState({ ...contactState, message: e.target.value })}
                  style={{
                    backgroundColor: theme.bgPrimary,
                    borderColor: theme.border,
                    color: theme.textPrimary
                  }}
                  className="w-full px-4 py-2.5 rounded-2xl border text-sm focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  style={{
                    backgroundColor: theme.accentPrimary,
                    color: theme.isDark ? '#141E1B' : '#FFFFFF'
                  }}
                  className="px-6 py-3 rounded-full font-semibold text-sm shadow-xs hover:opacity-95 transition cursor-pointer"
                >
                  Send Message
                </button>

                {messageSent && (
                  <motion.span
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ color: theme.accentPrimary }}
                    className="text-xs font-semibold flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Message received - thanks for reaching out!
                  </motion.span>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CLEAN FOOTER
      ===================================================================== */}
      <footer
        style={{ backgroundColor: theme.bgSecondary, borderColor: theme.border }}
        className="relative z-20 border-t py-8 transition-colors duration-700"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5">
            <div
              style={{ borderColor: theme.border }}
              className="w-7 h-7 rounded-full overflow-hidden border shrink-0"
            >
              <img
                src={avatarLogo}
                alt="Reetik Sil"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-semibold">
              Reetik Sil • MCA, Tezpur University • Mobile, Web &amp; AI/ML
            </span>
          </div>

          <div style={{ color: theme.textMuted }} className="flex items-center gap-5 font-medium">
            <a href="#top" className="hover:underline">
              Overview
            </a>
            <a href="#projects" className="hover:underline">
              Projects
            </a>
            <a href="#stack" className="hover:underline">
              Stack
            </a>
            <a href="#contact" className="hover:underline">
              Contact
            </a>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          OVERLEAF RESUME PDF MODAL
      ===================================================================== */}
      <AnimatePresence>
        {resumeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.96, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 10 }}
              transition={SMOOTH_SPRING}
              style={{
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.border,
                color: theme.textPrimary
              }}
              className="w-full max-w-4xl rounded-3xl border p-5 sm:p-6 shadow-xl max-h-[92vh] flex flex-col gap-4"
            >
              <div
                style={{ borderColor: theme.border }}
                className="flex items-center justify-between border-b pb-3.5 gap-3"
              >
                <div>
                  <h3 className="text-lg sm:text-xl font-bold">Reetik Sil - Resume</h3>
                  <p style={{ color: theme.textMuted }} className="text-xs mt-0.5">
                    MCA Candidate (Tezpur University) • Jorhat, Assam
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href="/Reetik_Sil_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: theme.bgPrimary,
                      borderColor: theme.border,
                      color: theme.textPrimary
                    }}
                    className="hidden sm:flex px-3.5 py-2 rounded-full border text-xs font-semibold items-center gap-1.5 hover:opacity-85 transition"
                  >
                    <span>Open Tab</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="/Reetik_Sil_Resume.pdf"
                    download="Reetik_Sil_Resume.pdf"
                    style={{
                      backgroundColor: theme.accentPrimary,
                      color: theme.isDark ? '#141E1B' : '#FFFFFF'
                    }}
                    className="px-4 py-2 rounded-full font-semibold text-xs flex items-center gap-1.5 hover:opacity-95 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(false)}
                    style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                    className="p-2 rounded-full border cursor-pointer"
                    aria-label="Close resume modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                style={{ borderColor: theme.border }}
                className="w-full h-[68vh] rounded-2xl border overflow-hidden bg-white"
              >
                <iframe
                  src="/Reetik_Sil_Resume.pdf"
                  title="Reetik Sil Overleaf Resume"
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
