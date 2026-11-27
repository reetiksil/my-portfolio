import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BrainCircuit,
  RefreshCw,
  CheckCircle2,
  Wifi,
  WifiOff,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Download,
  Palette,
  Smartphone,
  Menu,
  X,
  Copy,
  Check,
  Sun,
  ShieldCheck,
  ChevronDown,
  ChevronRight,
  Volume2,
  VolumeX,
  Terminal,
  Wind,
  Clock,
  Sliders,
  Eye,
  Layers,
  Database,
  CheckCheck,
  Play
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
    timeRangeLabel: '05:00 – 10:59',
    periodName: 'Crisp Morning Dew',
    tagline: 'Fresh dew-kissed sage, morning sun & songbirds',
    ecosystemBadge: '☀️ Morning Sun & Songbirds',
    creatureType: 'bird',
    creatureName: 'Morning Songbird',
    creatureEmoji: '🐦',
    creaturePrompt: 'Click songbird to chirp 🎵',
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
    windRibbonColor: 'rgba(78, 125, 99, 0.11)'
  },
  sunlit: {
    id: 'sunlit',
    label: 'Sunlit Botanical',
    timeRangeLabel: '11:00 – 15:29',
    periodName: 'Radiant Daylight Meadow',
    tagline: 'Cheerful meadow green, dandelion seeds & butterflies',
    ecosystemBadge: '🦋 Meadow Butterflies & Pollen',
    creatureType: 'butterfly',
    creatureName: 'Swallowtail Butterfly',
    creatureEmoji: '🦋',
    creaturePrompt: 'Click butterfly for harp chime ✨',
    isDark: false,
    skyMode: 'day',
    swatch: '#3E7B67',
    bgPrimary: '#FAF8F4',
    bgSecondary: '#F2F5EE',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    border: '#E5E3DA',
    textPrimary: '#26332E',
    textMuted: '#67736C',
    accentPrimary: '#3E7B67',
    accentPrimarySoft: '#D9EBE4',
    accentSecondary: '#E59A54',
    accentSecondarySoft: '#FDF0E1',
    accentTertiary: '#588BAE',
    accentTertiarySoft: '#E2EFF7',
    leafColors: ['#4F8E78', '#6AA58B', '#88BE99', '#5A9367', '#9CCCA4'],
    windRibbonColor: 'rgba(62, 123, 103, 0.11)'
  },
  golden: {
    id: 'golden',
    label: 'Golden Hour Peach',
    timeRangeLabel: '15:30 – 18:29',
    periodName: 'Golden Hour Glow',
    tagline: 'Amber sunset orb, autumn leaves & darting dragonflies',
    ecosystemBadge: '🌅 Amber Sun & Dragonflies',
    creatureType: 'dragonfly',
    creatureName: 'Amber Dragonfly',
    creatureEmoji: '蜻',
    creaturePrompt: 'Click dragonfly for bamboo chime 🎐',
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
    windRibbonColor: 'rgba(217, 119, 87, 0.11)'
  },
  twilight: {
    id: 'twilight',
    label: 'Twilight Lavender & Mist',
    timeRangeLabel: '18:30 – 20:59',
    periodName: 'Serene Blue-Hour Dusk',
    tagline: 'Coastal slate blue, crescent dusk & pastel luna moths',
    ecosystemBadge: '🌙 Dusk Moths & Mist Motes',
    creatureType: 'moth',
    creatureName: 'Twilight Luna Moth',
    creatureEmoji: '🦋',
    creaturePrompt: 'Click luna moth for celesta bell 🔔',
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
    windRibbonColor: 'rgba(91, 127, 166, 0.12)'
  },
  starlit: {
    id: 'starlit',
    label: 'Starlit Moss',
    timeRangeLabel: '21:00 – 04:59',
    periodName: 'Cozy Nocturnal Sanctuary',
    tagline: 'Velvety moss-slate, fireflies, night bats & perched owl',
    ecosystemBadge: '🦇 Night Bats, Owl & Fireflies',
    creatureType: 'bat',
    creatureName: 'Nocturnal Pipistrelle Bat',
    creatureEmoji: '🦇',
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
    windRibbonColor: 'rgba(127, 169, 144, 0.14)'
  },
  sakura: {
    id: 'sakura',
    label: 'Sakura & Spring Tea',
    timeRangeLabel: 'Seasonal / Bonus',
    periodName: 'Blossom & Fresh Sprout',
    tagline: 'Floating cherry blossoms, tea leaves & Mejiro spring birds',
    ecosystemBadge: '🌸 Cherry Blossoms & Mejiro Birds',
    creatureType: 'mejiro',
    creatureName: 'Sakura Mejiro Bird',
    creatureEmoji: '🌸',
    creaturePrompt: 'Click Mejiro bird for spring song 🎶',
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
    windRibbonColor: 'rgba(200, 122, 136, 0.13)'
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
    return { season: 'Spring', emoji: '🌱', note: 'Fresh spring breeze' };
  }
  if (month >= 5 && month <= 7) {
    return { season: 'Monsoon & Summer', emoji: '🌿', note: 'Lush green canopy' };
  }
  if (month >= 8 && month <= 10) {
    return { season: 'Autumn', emoji: '🍃', note: 'Crisp October zephyr' };
  }
  return { season: 'Winter', emoji: '☀️', note: 'Serene winter sun' };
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
// SUBLIME 60FPS CALM BREEZE, SAKURA BLOSSOMS & ATMOSPHERIC SKY CANVAS
// ============================================================================

const CalmBreezeCanvas = ({ theme, breezeMode }) => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999, vx: 0, vy: 0, lastX: -9999, lastY: -9999 });

  useEffect(() => {
    if (breezeMode === 'still') return;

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
    const speedMultiplier = isZephyr ? 1.38 : 0.88;
    const leafPalette = theme.leafColors || ['#5F8D75', '#78A88E', '#8FB996'];
    const sakuraPalette = theme.sakuraColors || ['#FFB7C5', '#F4A2B8', '#FFD1DC'];

    // Determine particle counts & types based on active mood
    const isSakura = theme.id === 'sakura';
    const isNight = theme.id === 'starlit';
    const isTwilight = theme.id === 'twilight';
    const isSunlit = theme.id === 'sunlit';
    const isMorning = theme.id === 'matcha';

    const totalBotanicalCount = isZephyr ? 15 : 10;

    // Create botanical particles: mix of green leaves and notched cherry blossom petals in Sakura mode
    const particles = Array.from({ length: totalBotanicalCount }, (_, i) => {
      const depth = 0.55 + Math.random() * 0.65;
      // In sakura theme, ~62% are pink cherry blossom petals, ~38% are fresh spring green tea leaves
      const kind = isSakura && i % 8 !== 0 && i % 3 !== 0 ? 'sakura_petal' : 'leaf';
      const color =
        kind === 'sakura_petal'
          ? sakuraPalette[i % sakuraPalette.length]
          : leafPalette[i % leafPalette.length];

      return {
        id: i,
        kind,
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (0.48 + Math.random() * 0.55) * depth * speedMultiplier,
        vy:
          (kind === 'sakura_petal'
            ? 0.22 + Math.random() * 0.34
            : 0.12 + Math.random() * 0.26) *
          depth *
          speedMultiplier,
        size:
          (kind === 'sakura_petal' ? 8.5 + Math.random() * 6.5 : 10 + Math.random() * 8) *
          depth,
        color,
        angle: Math.random() * Math.PI * 2,
        angularSpeed: (Math.random() - 0.5) * (kind === 'sakura_petal' ? 0.022 : 0.014),
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.012 + Math.random() * 0.016,
        tumblePhase: Math.random() * Math.PI * 2,
        tumbleSpeed: 0.018 + Math.random() * 0.02,
        depth,
        opacity: theme.isDark
          ? 0.36 + depth * 0.24
          : kind === 'sakura_petal'
          ? 0.62 + depth * 0.28
          : 0.42 + depth * 0.32
      };
    });

    // Ambient luminous motes (Fireflies at night, Dewdrops in morning, Pollen in sunlit, Dusk motes in twilight)
    const moteCount = isNight ? 14 : isTwilight || isMorning || isSunlit ? 9 : 5;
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
        ? Array.from({ length: isNight ? 24 : 9 }, (_, i) => ({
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

      const gust = Math.sin(time * 0.75) * 0.32 + Math.cos(time * 0.32) * 0.18;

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

      // 1. Render subtle translucent wind ribbons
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
      particles.forEach((p) => {
        p.swayPhase += p.swaySpeed * speedMultiplier;
        p.tumblePhase += p.tumbleSpeed * speedMultiplier;
        p.angle += p.angularSpeed;

        const waveX = p.vx + Math.max(0, gust) * 0.65 * p.depth;
        const waveY =
          p.vy +
          Math.sin(p.swayPhase) * (p.kind === 'sakura_petal' ? 0.55 : 0.42) * p.depth -
          Math.max(0, gust) * 0.12;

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

        if (p.x > width + 40) {
          p.x = -35;
          p.y = Math.random() * height * 0.85 + height * 0.05;
        } else if (p.x < -45) {
          p.x = width + 35;
        }

        if (p.y > height + 40) {
          p.y = -30;
          p.x = Math.random() * width;
        } else if (p.y < -45) {
          p.y = height + 30;
        }

        if (p.kind === 'sakura_petal') {
          drawSakuraPetal(p);
        } else {
          drawLeaf(p);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [theme, breezeMode]);

  if (breezeMode === 'still') return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 transition-opacity duration-700"
      aria-hidden="true"
    />
  );
};

// ============================================================================
// INTERACTIVE LIVING CREATURES & SKY PHENOMENA LAYER (BIRDS, BATS, BUTTERFLIES)
// ============================================================================

const InteractiveCreaturesLayer = ({
  theme,
  soundEnabled,
  breezeMode,
  summonTrigger,
  onCreatureNote
}) => {
  const [creatures, setCreatures] = useState([]);
  const [clickEffects, setClickEffects] = useState([]);
  const [sunPulse, setSunPulse] = useState(false);

  // Initialize theme-matched creatures that fly around and randomly perch on spots
  useEffect(() => {
    if (breezeMode === 'still') {
      setCreatures([]);
      return;
    }

    const type = theme.creatureType || 'bird';
    // Curated viewport perch spots (aligning nicely with navbar, hero card top, bento edges)
    const perchSpots = [
      { xPct: 22, yPct: 14 },
      { xPct: 76, yPct: 16 },
      { xPct: 62, yPct: 24 },
      { xPct: 16, yPct: 48 },
      { xPct: 84, yPct: 52 },
      { xPct: 34, yPct: 74 },
      { xPct: 72, yPct: 76 }
    ];

    const initialCreatures = Array.from({ length: 2 }, (_, idx) => {
      const spot = perchSpots[(idx * 3) % perchSpots.length];
      const startPerched = idx === 1;
      return {
        id: `${theme.id}-${idx}`,
        type,
        xPct: startPerched ? spot.xPct : 18 + idx * 36,
        yPct: startPerched ? spot.yPct : 20 + idx * 16,
        targetXPct: spot.xPct,
        targetYPct: spot.yPct,
        state: startPerched ? 'perched' : 'flying', // 'flying' | 'perched'
        facingRight: idx % 2 === 0,
        scale: 0.92 + (idx % 2) * 0.12
      };
    });

    setCreatures(initialCreatures);

    // Autonomous AI loop: creatures smoothly alternate between flying around and sitting/perching
    const interval = setInterval(() => {
      setCreatures((prev) =>
        prev.map((c) => {
          const rand = Math.random();
          if (c.state === 'perched') {
            // 32% chance to take off and fly to a new random sky coordinate or perch
            if (rand < 0.32) {
              const nextX = 10 + Math.random() * 80;
              const nextY = 12 + Math.random() * 68;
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
            // Currently flying -> 55% chance to pick a random spot and sit/perch peacefully
            if (rand < 0.55) {
              const spot = perchSpots[Math.floor(Math.random() * perchSpots.length)];
              const jitterX = (Math.random() - 0.5) * 8;
              const jitterY = (Math.random() - 0.5) * 4;
              const destX = Math.max(8, Math.min(90, spot.xPct + jitterX));
              const destY = Math.max(10, Math.min(84, spot.yPct + jitterY));
              return {
                ...c,
                state: 'perched',
                facingRight: destX >= c.xPct,
                xPct: destX,
                yPct: destY
              };
            } else {
              // Keep gliding to another point in the breeze
              const nextX = 10 + Math.random() * 80;
              const nextY = 10 + Math.random() * 65;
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
    }, 6800);

    return () => clearInterval(interval);
  }, [theme.id, theme.creatureType, breezeMode]);

  // Respond when user clicks "Call Nature Friend" in the UI
  useEffect(() => {
    if (!summonTrigger) return;
    const type = theme.creatureType || 'bird';
    const newId = `summoned-${Date.now()}`;
    const destX = 24 + Math.random() * 52;
    const destY = 18 + Math.random() * 45;

    setCreatures((prev) => [
      ...prev.slice(-2), // cap max active interactive creatures at 3 so UI stays serene
      {
        id: newId,
        type,
        xPct: destX,
        yPct: destY,
        state: 'perched',
        facingRight: Math.random() > 0.5,
        scale: 1.05
      }
    ]);
  }, [summonTrigger, theme.creatureType]);

  const handleCreatureClick = (creature, e) => {
    e.stopPropagation();
    playCreatureSound(soundEnabled, creature.type);

    const effectId = Date.now() + Math.random();
    const labelMap = {
      bird: '🎵 Chirp-trill!',
      mejiro: '🌸 Mejiro song!',
      bat: '(( • )) Sonar ping!',
      butterfly: '✨ Flutter chime!',
      dragonfly: '🎐 Zip!',
      moth: '🔔 Luna glow!'
    };

    setClickEffects((prev) => [
      ...prev,
      {
        id: effectId,
        xPct: creature.xPct,
        yPct: creature.yPct,
        type: creature.type,
        text: labelMap[creature.type] || '✨'
      }
    ]);

    setTimeout(() => {
      setClickEffects((prev) => prev.filter((ef) => ef.id !== effectId));
    }, 1300);

    if (onCreatureNote) {
      onCreatureNote(creature.type);
    }

    // Make the clicked creature joyfully take flight to a new spot
    const nextX = 12 + Math.random() * 76;
    const nextY = 12 + Math.random() * 62;
    setCreatures((prev) =>
      prev.map((c) =>
        c.id === creature.id
          ? {
              ...c,
              state: 'flying',
              facingRight: nextX >= c.xPct,
              xPct: nextX,
              yPct: nextY
            }
          : c
      )
    );
  };

  const handleSkyPhenomenonClick = () => {
    setSunPulse(true);
    playCreatureSound(soundEnabled, theme.id === 'starlit' ? 'owl' : 'sun');
    if (onCreatureNote) {
      onCreatureNote(theme.id === 'starlit' ? 'owl' : 'sun');
    }
    setTimeout(() => setSunPulse(false), 1200);
  };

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
          INTERACTIVE SKY PHENOMENON IN UPPER-LEFT / RIGHT SKY
          (Radiant Sun for Morning/Day/Golden, Cozy Perched Owl on Branch for Night)
      ===================================================================== */}
      {theme.id === 'matcha' && (
        <motion.button
          type="button"
          onClick={handleSkyPhenomenonClick}
          animate={sunPulse ? { scale: [1, 1.18, 1] } : { y: [-2, 2, -2] }}
          transition={{ duration: sunPulse ? 0.6 : 5, repeat: sunPulse ? 0 : Infinity }}
          className="pointer-events-auto fixed top-20 left-5 sm:left-10 z-30 group cursor-pointer focus:outline-none hidden sm:flex items-center gap-2"
          title="Click the Morning Sun for a warm harmonic chord ☀️"
        >
          <div className="relative flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-amber-300/35 animate-ping absolute" />
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-200 via-amber-300 to-orange-300 shadow-md flex items-center justify-center border border-white/60">
              <Sun className="w-5 h-5 text-amber-900/80 group-hover:rotate-45 transition-transform duration-500" />
            </div>
          </div>
          <span
            style={{
              backgroundColor: theme.surfaceElevated,
              borderColor: theme.border,
              color: theme.textMuted
            }}
            className="opacity-0 group-hover:opacity-100 transition-opacity px-2.5 py-1 rounded-full border text-[10px] font-semibold shadow-2xs"
          >
            Morning Sun • Click to chime ☀️
          </span>
        </motion.button>
      )}

      {theme.id === 'starlit' && (
        <motion.button
          type="button"
          onClick={handleSkyPhenomenonClick}
          animate={sunPulse ? { scale: [1, 1.14, 1] } : { y: [-1.5, 1.5, -1.5] }}
          transition={{ duration: sunPulse ? 0.6 : 4.5, repeat: sunPulse ? 0 : Infinity }}
          className="pointer-events-auto fixed top-20 left-5 sm:left-10 z-30 group cursor-pointer focus:outline-none hidden sm:flex items-center gap-2"
          title="Click the Nocturnal Owl for a gentle 'Hoo-hoo' flute call 🦉"
        >
          <div
            style={{
              backgroundColor: theme.surfaceElevated,
              borderColor: theme.border
            }}
            className="p-2 rounded-2xl border shadow-md flex items-center gap-2"
          >
            {/* Cute Perched Barn/Snowy Owl SVG */}
            <svg viewBox="0 0 40 40" className="w-8 h-8">
              {/* Pine Branch */}
              <line x1="4" y1="34" x2="36" y2="34" stroke="#7FA990" strokeWidth="2.5" strokeLinecap="round" />
              {/* Owl Body */}
              <ellipse cx="20" cy="21" rx="9" ry="11" fill="#8D7765" />
              <ellipse cx="20" cy="23" rx="6" ry="7.5" fill="#E6DCD2" />
              {/* Feather Tufts / Ears */}
              <path d="M 12 12 L 10 7 L 16 11 Z" fill="#6E5A4B" />
              <path d="M 28 12 L 30 7 L 24 11 Z" fill="#6E5A4B" />
              {/* Big Golden Owl Eyes */}
              <circle cx="16.5" cy="16" r="3.4" fill="#FFFFFF" />
              <circle cx="23.5" cy="16" r="3.4" fill="#FFFFFF" />
              <circle cx="16.5" cy="16" r="1.8" fill="#17211E" />
              <circle cx="23.5" cy="16" r="1.8" fill="#17211E" />
              <path d="M 19 18 L 21 18 L 20 20.5 Z" fill="#E2B86B" />
            </svg>
            <span className="text-[10px] font-semibold pr-1 hidden md:inline" style={{ color: theme.textMuted }}>
              Click Owl 🦉
            </span>
          </div>
        </motion.button>
      )}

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
            left: { duration: 3.8, ease: 'easeInOut' },
            top: { duration: 3.8, ease: 'easeInOut' },
            opacity: { duration: 0.4 },
            scale: { duration: 0.4 }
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
                {creature.type === 'bat' ? '🌙' : creature.type === 'mejiro' ? '🌸' : '♪'}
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

          {/* Developer Character at Desk */}
          <g>
            <path
              d="M168 292 L180 204 C184 182, 204 172, 235 172 C266 172, 286 182, 290 204 L302 292 Z"
              fill={theme.accentPrimary}
            />
            <path d="M218 172 L235 196 L252 172 Z" fill={theme.surface} />
            <rect x="224" y="144" width="22" height="32" rx="10" fill="#F5D6C6" />
            <circle cx="235" cy="126" r="26" fill="#F5D6C6" />
            <path
              d="M208 126 C206 100, 224 90, 242 92 C258 94, 266 108, 261 124 C253 114, 240 110, 225 112 C216 113, 211 119, 208 126 Z"
              fill="#242B28"
            />
            <path
              d="M224 124 C226 121, 230 121, 232 124"
              stroke="#242B28"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M240 124 C242 121, 246 121, 248 124"
              stroke="#242B28"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M229 136 C233 141, 241 141, 245 136"
              stroke="#242B28"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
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
          <span className="font-mono shrink-0">Tezpur, Assam</span>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// INTERACTIVE PROJECT PREVIEWS
// ============================================================================

// Widget 1: Interactive Dermoscopic Pipeline & Mask Overlay Explorer
const DermoscopicPipelineExplorer = ({ theme, soundEnabled }) => {
  const [activeStep, setActiveStep] = useState(2);
  const [maskOpacity, setMaskOpacity] = useState(78);

  const steps = [
    {
      id: 0,
      short: '1. Input',
      title: 'Raw Dermoscopic Image Acquisition',
      metric: 'ISIC / HAM10000 RGB',
      progress: 25,
      detail:
        'Ingests high-resolution dermoscopic skin lesion images and standardizes dimensions (256×256) and color channels for deterministic batch training.',
      archNote: 'Reproducible data loader with stratified train/validation splits',
      evalMetric: '256×256 Normalized Tensor'
    },
    {
      id: 1,
      short: '2. Cleanse',
      title: 'Morphological Hair & Glare Filtering',
      metric: 'OpenCV Inpainting',
      progress: 50,
      detail:
        'Applies morphological black-hat filtering and Telea inpainting to gently remove hair occlusions and uneven illumination artifacts.',
      archNote: 'Automated OpenCV preprocessing stage before U-Net forward pass',
      evalMetric: 'SNR +4.2 dB Artifact Reduction'
    },
    {
      id: 2,
      short: '3. U-Net Mask',
      title: 'Pixel-Precise U-Net Boundary Segmentation',
      metric: 'Dice / IoU Optimization',
      progress: 78,
      detail:
        'Encoder-decoder U-Net with skip connections isolates the exact lesion contour from healthy skin, generating a clean Region of Interest (ROI).',
      archNote: 'Skip-connection encoder-decoder trained with Dice + Binary Cross-Entropy loss',
      evalMetric: 'Dice Similarity & Jaccard IoU'
    },
    {
      id: 3,
      short: '4. Classify',
      title: 'Multi-Class Cancer Classification Head',
      metric: 'Confidence Calibration',
      progress: 100,
      detail:
        'CNN classifier evaluates segmented lesion features to distinguish benign nevi from malignant melanoma categories with calibrated confidence.',
      archNote: 'ROI-cropped feature extraction prevents background bias during inference',
      evalMetric: 'Multi-Class ROC-AUC & F1'
    }
  ];

  const current = steps[activeStep];

  return (
    <div
      style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
      className="rounded-3xl border ring-1 ring-black/5 p-5 sm:p-6 space-y-4 transition-colors duration-500"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold flex items-center gap-2">
          <BrainCircuit className="w-4 h-4" style={{ color: theme.accentPrimary }} />
          <span>Interactive Dermoscopic Vision Pipeline</span>
        </span>
        <span
          style={{
            backgroundColor: theme.accentPrimarySoft,
            color: theme.accentPrimary
          }}
          className="px-3 py-1 rounded-full font-mono text-[11px] font-medium"
        >
          {current.metric}
        </span>
      </div>

      {/* Step Selector Pills with Smooth Spring Active Indicator */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {steps.map((step, idx) => {
          const isSelected = activeStep === idx;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => {
                setActiveStep(idx);
                playSereneChime(soundEnabled, 'spark');
              }}
              style={{
                backgroundColor: isSelected ? theme.accentPrimary : theme.surface,
                color: isSelected ? '#FFFFFF' : theme.textPrimary,
                borderColor: isSelected ? theme.accentPrimary : theme.border
              }}
              className="px-3 py-2.5 rounded-2xl border text-center text-xs font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              {step.short}
            </button>
          );
        })}
      </div>

      {/* Visual Representation & Interactive Lesion Mask Opacity */}
      <div
        style={{ backgroundColor: theme.surface, borderColor: theme.border }}
        className="rounded-2xl border p-4 flex flex-col sm:flex-row items-center gap-4"
      >
        {/* Minimalist Dermoscope Viewport Diagram */}
        <div
          style={{ backgroundColor: theme.bgSecondary, borderColor: theme.border }}
          className="w-32 h-28 rounded-2xl border flex flex-col items-center justify-center shrink-0 relative overflow-hidden"
        >
          <svg viewBox="0 0 120 100" className="w-full h-full">
            <circle
              cx="60"
              cy="50"
              r="37"
              stroke={theme.border}
              strokeWidth="2"
              fill={theme.surface}
            />
            {/* Base Dermoscopic Lesion Silhouette */}
            <path
              d="M42 42 C46 30, 70 28, 78 38 C86 48, 82 68, 66 72 C50 76, 38 66, 38 52 C38 46, 40 44, 42 42 Z"
              fill="#D9B8A6"
              opacity="0.75"
            />
            {/* U-Net Segmentation Mask Overlay Controlled by Slider */}
            {activeStep >= 2 && (
              <path
                d="M42 42 C46 30, 70 28, 78 38 C86 48, 82 68, 66 72 C50 76, 38 66, 38 52 C38 46, 40 44, 42 42 Z"
                fill={theme.accentPrimary}
                fillOpacity={maskOpacity / 100}
                stroke={theme.accentPrimary}
                strokeWidth="2.5"
                strokeDasharray={activeStep === 2 ? '3 2' : 'none'}
              />
            )}
            {/* Hair Artifacts on Step 0 */}
            {activeStep === 0 && (
              <g stroke={theme.textMuted} strokeWidth="1.1" opacity="0.55">
                <line x1="32" y1="35" x2="85" y2="60" />
                <line x1="45" y1="75" x2="78" y2="28" />
              </g>
            )}
            {/* Feature Centroid on Step 3 */}
            {activeStep === 3 && (
              <g>
                <circle cx="60" cy="50" r="6" fill="#FFFFFF" />
                <circle cx="60" cy="50" r="3.5" fill={theme.accentSecondary} />
              </g>
            )}
          </svg>
        </div>

        <div className="flex-1 space-y-2.5 w-full">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold">{current.title}</span>
            <span style={{ color: theme.textMuted }} className="font-mono text-[11px]">
              Stage {activeStep + 1}/4
            </span>
          </div>
          <p style={{ color: theme.textMuted }} className="text-xs leading-relaxed">
            {current.detail}
          </p>

          {/* Smooth Spring Progress Bar */}
          <div
            style={{ backgroundColor: theme.bgSecondary }}
            className="w-full h-2 rounded-full overflow-hidden"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${current.progress}%` }}
              transition={SMOOTH_SPRING}
              style={{ backgroundColor: theme.accentPrimary }}
              className="h-full rounded-full"
            />
          </div>

          {/* Interactive U-Net Mask Opacity Slider */}
          <div className="pt-1 flex items-center justify-between gap-3 text-[11px]">
            <span style={{ color: theme.textMuted }} className="flex items-center gap-1.5 font-medium">
              <Sliders className="w-3 h-3" style={{ color: theme.accentPrimary }} />
              <span>U-Net Mask Overlay: {maskOpacity}%</span>
            </span>
            <input
              type="range"
              min="15"
              max="95"
              value={maskOpacity}
              onChange={(e) => {
                setMaskOpacity(Number(e.target.value));
                if (activeStep < 2) setActiveStep(2);
              }}
              aria-label="U-Net Mask Overlay Opacity"
              className="w-28 sm:w-36 accent-emerald-600 cursor-pointer h-1.5 rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Clean Architectural Takeaways Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <div
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="p-3 rounded-2xl border flex items-start gap-2.5"
        >
          <Layers className="w-4 h-4 shrink-0 mt-0.5" style={{ color: theme.accentPrimary }} />
          <div>
            <span
              style={{ color: theme.textMuted }}
              className="text-[10px] font-bold uppercase tracking-wider block"
            >
              Pipeline Design Note
            </span>
            <span className="font-medium text-[11px]">{current.archNote}</span>
          </div>
        </div>
        <div
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="p-3 rounded-2xl border flex items-start gap-2.5"
        >
          <Eye className="w-4 h-4 shrink-0 mt-0.5" style={{ color: theme.accentSecondary }} />
          <div>
            <span
              style={{ color: theme.textMuted }}
              className="text-[10px] font-bold uppercase tracking-wider block"
            >
              Stage Output / Target
            </span>
            <span className="font-medium text-[11px]">{current.evalMetric}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Widget 2: Krishnapriya Artistry Art & Craft School Dual Portal Preview
const ArtSchoolPortalPreview = ({ theme, soundEnabled }) => {
  const [portalTab, setPortalTab] = useState('public');
  const [selectedCategory, setSelectedCategory] = useState('All Mediums');

  const workshops = [
    {
      title: 'Botanical Watercolor & Natural Pigments',
      category: 'Painting',
      batch: 'Weekend Morning Batch',
      seats: '4 Seats Left'
    },
    {
      title: 'Terracotta Clay & Hand-Built Pottery',
      category: 'Sculpture',
      batch: 'Tue & Thu Evening',
      seats: 'Open Enrollment'
    },
    {
      title: 'Traditional Assamese Folk Motifs & Craft',
      category: 'Folk Art',
      batch: 'Saturday Studio',
      seats: '95% Full'
    }
  ];

  const filteredWorkshops =
    selectedCategory === 'All Mediums'
      ? workshops
      : workshops.filter((w) => w.category === selectedCategory);

  return (
    <div
      style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
      className="rounded-3xl border ring-1 ring-black/5 p-5 sm:p-6 space-y-4 transition-colors duration-500"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold flex items-center gap-2">
          <Palette className="w-4 h-4" style={{ color: theme.accentSecondary }} />
          <span>Dual-Portal Architecture Switcher</span>
        </span>

        <div
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="p-1 rounded-2xl border inline-flex gap-1"
        >
          <button
            type="button"
            onClick={() => {
              setPortalTab('public');
              playSereneChime(soundEnabled, 'spark');
            }}
            style={{
              backgroundColor: portalTab === 'public' ? theme.accentPrimary : 'transparent',
              color: portalTab === 'public' ? '#FFFFFF' : theme.textPrimary
            }}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer"
          >
            Public View (95% Ready)
          </button>
          <button
            type="button"
            onClick={() => {
              setPortalTab('admin');
              playSereneChime(soundEnabled, 'spark');
            }}
            style={{
              backgroundColor: portalTab === 'admin' ? theme.accentSecondary : 'transparent',
              color: portalTab === 'admin' ? '#FFFFFF' : theme.textPrimary
            }}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer"
          >
            Admin Studio (In Progress)
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {portalTab === 'public' ? (
          <motion.div
            key="public"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={SMOOTH_SPRING}
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            className="rounded-2xl border p-4 space-y-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-xs font-bold">Public Showcase &amp; Workshop Catalog</h4>
                <p style={{ color: theme.textMuted }} className="text-[11px]">
                  Warm, welcoming interface for students &amp; parents — almost ready for launch
                </p>
              </div>

              {/* Interactive Category Filter Pills */}
              <div className="flex flex-wrap gap-1">
                {['All Mediums', 'Painting', 'Sculpture', 'Folk Art'].map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      style={{
                        backgroundColor: active ? theme.accentPrimarySoft : theme.bgPrimary,
                        color: active ? theme.accentPrimary : theme.textMuted,
                        borderColor: theme.border
                      }}
                      className="px-2.5 py-1 rounded-xl border text-[10px] font-semibold transition cursor-pointer"
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              {filteredWorkshops.map((w) => (
                <div
                  key={w.title}
                  style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                  className="p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <span className="font-semibold block">{w.title}</span>
                    <span style={{ color: theme.textMuted }} className="text-[11px]">
                      {w.category} • {w.batch}
                    </span>
                  </div>
                  <span
                    style={{
                      backgroundColor: theme.accentPrimarySoft,
                      color: theme.accentPrimary
                    }}
                    className="px-2.5 py-1 rounded-full font-mono text-[10px] font-semibold flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3 h-3" /> {w.seats}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="admin"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={SMOOTH_SPRING}
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            className="rounded-2xl border p-4 space-y-3.5"
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold">Admin Studio CMS &amp; Operations Panel</h4>
                <p style={{ color: theme.textMuted }} className="text-[11px]">
                  Role-based dashboard for managing gallery uploads, enrollments, and curriculum
                </p>
              </div>
              <span
                style={{
                  backgroundColor: theme.accentSecondarySoft,
                  color: theme.accentSecondary
                }}
                className="px-2.5 py-1 rounded-full font-mono text-[11px] font-semibold"
              >
                Active Build
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              {[
                { title: 'Student Artwork Uploader', state: 'In Progress', pct: 70 },
                { title: 'Batch & Roster CRUD API', state: 'In Progress', pct: 65 },
                { title: 'JWT Role-Based Auth Guard', state: 'Architected', pct: 85 }
              ].map((item) => (
                <div
                  key={item.title}
                  style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                  className="p-3 rounded-xl border flex flex-col justify-between gap-2"
                >
                  <span className="font-medium text-[11px]">{item.title}</span>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px]">
                      <span style={{ color: theme.accentSecondary }} className="font-semibold">
                        {item.state}
                      </span>
                      <span style={{ color: theme.textMuted }} className="font-mono">
                        {item.pct}%
                      </span>
                    </div>
                    <div
                      style={{ backgroundColor: theme.surface }}
                      className="w-full h-1.5 rounded-full overflow-hidden"
                    >
                      <div
                        style={{
                          width: `${item.pct}%`,
                          backgroundColor: theme.accentSecondary
                        }}
                        className="h-full rounded-full"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Widget 3: Offline-First Field Platform Local-to-Server Sync Sandbox
const SereneSyncSandbox = ({ theme, soundEnabled }) => {
  const [isOnline, setIsOnline] = useState(false);
  const [queuedItems, setQueuedItems] = useState([
    { id: 'field-101', label: 'Site Soil & Moisture Log #101', ts: 'HLC-01' },
    { id: 'field-102', label: 'Offline GPS Boundary Check #102', ts: 'HLC-02' }
  ]);
  const [syncedItems, setSyncedItems] = useState([
    { id: 'field-099', label: 'Baseline Field Telemetry #099', ts: 'HLC-00' },
    { id: 'field-100', label: 'Equipment Safety Inspection #100', ts: 'HLC-00' }
  ]);
  const [statusMessage, setStatusMessage] = useState(
    'Offline in remote sector — mutations are safely persisted in the local SQLite outbox queue.'
  );

  const handleQueueNote = () => {
    const nextNum = 101 + queuedItems.length + syncedItems.length - 1;
    const topics = [
      `Field Sensor Reading #${nextNum}`,
      `Remote Crop & Weather Log #${nextNum}`,
      `Asset Maintenance Entry #${nextNum}`,
      `Water Table Telemetry #${nextNum}`
    ];
    const picked = topics[nextNum % topics.length];
    const newEntry = {
      id: `field-${nextNum}-${Date.now().toString().slice(-2)}`,
      label: picked,
      ts: `HLC-${nextNum}`
    };

    playSereneChime(soundEnabled, 'spark');

    if (isOnline) {
      setSyncedItems((prev) => [newEntry, ...prev.slice(0, 3)]);
      setStatusMessage(
        `Connected: "${picked}" pushed directly to Fastify Sync Server with zero conflict.`
      );
    } else {
      setQueuedItems((prev) => [...prev, newEntry]);
      setStatusMessage(`Saved locally: "${picked}" appended to SQLite Outbox while offline.`);
    }
  };

  const handleRestoreAndSync = () => {
    playSereneChime(soundEnabled, 'chime');
    if (!isOnline) {
      setIsOnline(true);
      if (queuedItems.length > 0) {
        const count = queuedItems.length;
        setSyncedItems((prev) => [...queuedItems, ...prev].slice(0, 5));
        setQueuedItems([]);
        setStatusMessage(
          `Connection restored! Delta Sync Engine reconciled ${count} queued mutation(s) to Cloud Postgres.`
        );
      } else {
        setStatusMessage(
          'Connection restored! Local SQLite and Cloud Server are in complete harmony.'
        );
      }
    } else {
      setIsOnline(false);
      setStatusMessage(
        'Switched to Remote Offline Mode — all field edits will queue safely on device.'
      );
    }
  };

  return (
    <div
      style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
      className="rounded-3xl border ring-1 ring-black/5 p-5 sm:p-6 space-y-4 transition-colors duration-500"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold flex items-center gap-2">
          <RefreshCw className="w-4 h-4" style={{ color: theme.accentTertiary }} />
          <span>Local-to-Server Sync Engine Sandbox</span>
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleQueueNote}
            style={{
              backgroundColor: theme.surface,
              borderColor: theme.border,
              color: theme.textPrimary
            }}
            className="px-3 py-1.5 rounded-xl border text-xs font-semibold hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer"
          >
            + Queue Field Log
          </button>
          <button
            type="button"
            onClick={handleRestoreAndSync}
            style={{
              backgroundColor: isOnline ? theme.accentPrimary : theme.accentSecondary,
              color: '#FFFFFF'
            }}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-2xs hover:opacity-95 transition cursor-pointer"
          >
            {isOnline ? (
              <>
                <Wifi className="w-3.5 h-3.5" />
                <span>Online (Simulate Drop)</span>
              </>
            ) : (
              <>
                <WifiOff className="w-3.5 h-3.5" />
                <span>Restore &amp; Sync ({queuedItems.length})</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Two Column Visual Flow: Local SQLite Queue -> Cloud Server */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="rounded-2xl border p-3.5 space-y-2"
        >
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5" style={{ color: theme.accentSecondary }} />
              <span>Local SQLite Outbox</span>
            </span>
            <span
              style={{
                backgroundColor: theme.accentSecondarySoft,
                color: theme.accentSecondary
              }}
              className="px-2 py-0.5 rounded-full font-mono text-[10px] font-bold"
            >
              {queuedItems.length} Queued
            </span>
          </div>

          <div className="space-y-1.5 min-h-[84px]">
            <AnimatePresence mode="popLayout">
              {queuedItems.length === 0 ? (
                <motion.div
                  key="empty-outbox"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ color: theme.textMuted }}
                  className="text-[11px] py-6 text-center"
                >
                  Outbox clean — 0 pending mutations!
                </motion.div>
              ) : (
                queuedItems.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 24 }}
                    transition={SMOOTH_SPRING}
                    style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                    className="px-2.5 py-1.5 rounded-xl border text-[11px] flex items-center justify-between"
                  >
                    <span className="truncate">{item.label}</span>
                    <span
                      style={{ color: theme.accentSecondary }}
                      className="text-[10px] font-mono ml-2 shrink-0"
                    >
                      {item.ts}
                    </span>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>

        <div
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="rounded-2xl border p-3.5 space-y-2"
        >
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5" style={{ color: theme.accentPrimary }} />
              <span>Cloud Sync Server</span>
            </span>
            <span
              style={{
                backgroundColor: theme.accentPrimarySoft,
                color: theme.accentPrimary
              }}
              className="px-2 py-0.5 rounded-full font-mono text-[10px] font-bold"
            >
              {syncedItems.length} Reconciled
            </span>
          </div>

          <div className="space-y-1.5 min-h-[84px]">
            <AnimatePresence mode="popLayout">
              {syncedItems.slice(0, 3).map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={SMOOTH_SPRING}
                  style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                  className="px-2.5 py-1.5 rounded-xl border text-[11px] flex items-center justify-between"
                >
                  <span className="truncate">{item.label}</span>
                  <span
                    style={{ color: theme.accentPrimary }}
                    className="text-[10px] font-medium flex items-center gap-1 ml-2 shrink-0"
                  >
                    <CheckCheck className="w-3 h-3" /> synced
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Gentle Status Footnote */}
      <div
        style={{ backgroundColor: theme.surface, borderColor: theme.border, color: theme.textMuted }}
        className="px-3.5 py-2.5 rounded-xl border text-xs flex items-center justify-between gap-2"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: isOnline ? theme.accentPrimary : theme.accentSecondary }}
          />
          <span className="truncate">{statusMessage}</span>
        </div>
        <span className="font-mono text-[10px] shrink-0 hidden sm:inline">
          Idempotent Delta Batch
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// STRUCTURED PROJECT CATALOG & TECHNICAL STACK DATA
// ============================================================================

const PROJECTS_CATALOG = [
  {
    id: 'skin-lesion',
    num: '01',
    title: 'Skin Lesion Segmentation & Classification',
    shortTitle: 'Skin Lesion AI',
    role: 'MCA Minor Project • Medical CV / Deep Learning',
    status: 'Active Research',
    accentKey: 'primary',
    summary:
      'An end-to-end medical computer vision pipeline trained on dermoscopic datasets (ISIC / HAM10000), combining hair-artifact removal with U-Net boundary segmentation and multi-class CNN classification.',
    highlights: [
      'Automated preprocessing with morphological black-hat filtering and OpenCV inpainting for clean dermoscopic frames.',
      'Pixel-level lesion mask generation via U-Net followed by malignancy classification on Kaggle GPU workflows.'
    ],
    stack: ['Python', 'U-Net', 'CNNs', 'OpenCV', 'ISIC / HAM10000', 'Kaggle GPU'],
    links: [{ label: 'Source & Notes', href: '#projects' }]
  },
  {
    id: 'art-school',
    num: '02',
    title: 'Krishnapriya Artistry — Art & Craft School Platform',
    shortTitle: 'Art & Craft School Platform',
    role: 'Full-Stack Web App • Public Site + Admin CMS',
    status: 'Public View 95% Ready',
    accentKey: 'secondary',
    summary:
      'A full-stack web platform for an Art & Craft institution, pairing a responsive public showcase for courses and exhibitions with an internal Admin Studio CMS.',
    highlights: [
      'Public portal with structured art programs, workshop schedules, student exhibition galleries, and inquiry flows.',
      'Role-based Admin CMS (in development) enabling staff to publish workshops and manage enrollments without code edits.'
    ],
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL / MongoDB', 'Nginx'],
    links: [
      { label: 'Public Preview', href: '#projects' },
      { label: 'Repository', href: '#projects' }
    ]
  },
  {
    id: 'offline-field',
    num: '03',
    title: 'Offline-First Field Platform',
    shortTitle: 'Offline-First Field Platform',
    role: 'React Native Group Project • Sync Engine & DevOps Lead',
    status: 'Architecture & Sync Dev',
    accentKey: 'tertiary',
    summary:
      'A 3-person React Native mobile platform for field teams in low- or zero-connectivity regions, where I own the Local-to-Server Sync Engine and DevOps pipeline.',
    highlights: [
      'SQLite local outbox queue, optimistic UI mutations, delta batching, and deterministic conflict resolution with retry backoff.',
      'Dockerized Fastify/Node sync APIs, GitHub Actions CI/CD gates, and staging observability.'
    ],
    stack: [
      'React Native',
      'TypeScript',
      'SQLite Outbox',
      'Delta Sync',
      'Docker',
      'GitHub Actions',
      'Fastify'
    ],
    links: [
      { label: 'Sync Architecture', href: '#projects' },
      { label: 'Repository', href: '#projects' }
    ]
  }
];

const STACK_GROUPS = [
  {
    id: 'devops',
    label: 'DevOps & Cloud',
    icon: Terminal,
    accentKey: 'primary',
    description: 'Reproducible runtimes, automated CI/CD, and network-level visibility.',
    items: [
      'Linux (Ubuntu)',
      'Docker',
      'GitHub Actions CI/CD',
      'Nginx',
      'Mininet & Wireshark',
      'Git & Bash Scripting'
    ]
  },
  {
    id: 'aiml',
    label: 'AI / ML & Vision',
    icon: BrainCircuit,
    accentKey: 'secondary',
    description: 'Medical image segmentation, CNN classification, and data pipelines.',
    items: [
      'Python',
      'U-Net Segmentation',
      'CNNs & Deep Learning',
      'OpenCV Preprocessing',
      'DBSCAN & K-Means',
      'Kaggle GPU Workflows'
    ]
  },
  {
    id: 'fullstack',
    label: 'Full-Stack & Mobile',
    icon: Layers,
    accentKey: 'tertiary',
    description: 'Offline-first mobile clients, sync APIs, and responsive web portals.',
    items: [
      'React & Tailwind CSS',
      'React Native',
      'TypeScript',
      'Node.js & Fastify',
      'Express',
      'SQLite Outbox',
      'MySQL & MongoDB'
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

  // Ambient Breeze & Audio Controls
  const [breezeMode, setBreezeMode] = useState('gentle'); // 'gentle' | 'zephyr' | 'still'
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Navigation & UI Popovers
  const [activeNav, setActiveNav] = useState('top');
  const [moodPopoverOpen, setMoodPopoverOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Interactive Project Catalog State
  const [selectedProjectId, setSelectedProjectId] = useState('skin-lesion');
  const [projectViewTab, setProjectViewTab] = useState('overview'); // 'overview' | 'preview'

  // Stack Filter & Contact Form
  const [stackFilter, setStackFilter] = useState('all');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactState, setContactState] = useState({
    name: '',
    email: '',
    topic: 'DevOps / Cloud Engineering Opportunity',
    message: ''
  });
  const [messageSent, setMessageSent] = useState(false);

  const moodPopoverRef = useRef(null);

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

  // Track active section on scroll
  useEffect(() => {
    const sectionIds = ['top', 'focus', 'projects', 'stack', 'contact'];
    const handleScroll = () => {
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

  // Close mood popover when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (moodPopoverRef.current && !moodPopoverRef.current.contains(e.target)) {
        setMoodPopoverOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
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

  const handleCycleBreeze = () => {
    const order = ['gentle', 'zephyr', 'still'];
    const next = order[(order.indexOf(breezeMode) + 1) % order.length];
    setBreezeMode(next);
    playSereneChime(soundEnabled, 'breeze');
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('reetik.devops@portfolio.dev');
    setCopiedEmail(true);
    playSereneChime(soundEnabled, 'spark');
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactState.name || !contactState.email || !contactState.message) return;
    setMessageSent(true);
    playSereneChime(soundEnabled, 'chime');
    setTimeout(() => {
      setContactState({
        name: '',
        email: '',
        topic: 'DevOps / Cloud Engineering Opportunity',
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

  const breezeLabel =
    breezeMode === 'gentle'
      ? 'Gentle Breeze'
      : breezeMode === 'zephyr'
      ? 'Autumn Zephyr'
      : 'Still';

  return (
    <div
      style={{
        backgroundColor: theme.bgPrimary,
        color: theme.textPrimary
      }}
      className="min-h-screen relative transition-colors duration-700 font-sans antialiased selection:bg-emerald-200 selection:text-emerald-950"
    >
      {/* Typography */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        html {
          scroll-behavior: smooth;
        }
        body {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .font-mono {
          font-family: 'JetBrains Mono', monospace;
        }
      `}</style>

      {/* Ambient Canvas & Creatures */}
      <CalmBreezeCanvas theme={theme} breezeMode={breezeMode} />
      <InteractiveCreaturesLayer
        theme={theme}
        soundEnabled={soundEnabled}
        breezeMode={breezeMode}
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
              onClick={() => setActiveNav('top')}
              className="flex items-center gap-2.5 pl-0.5 pr-2 py-0.5 rounded-full shrink-0"
            >
              <div
                style={{
                  backgroundColor: theme.accentPrimarySoft,
                  color: theme.accentPrimary
                }}
                className="w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-xs"
              >
                RS
              </div>
              <span className="hidden sm:inline font-bold text-sm tracking-tight">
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
                    onClick={() => setActiveNav(item.id)}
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
            <div className="flex items-center gap-1.5 shrink-0">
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
                  className="px-2.5 py-1.5 rounded-full border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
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
                      className="absolute right-0 mt-2.5 w-80 rounded-3xl border ring-1 ring-black/10 shadow-xl p-3.5 z-50 space-y-3"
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

                      <div className="space-y-1 max-h-60 overflow-y-auto pr-0.5">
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
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Subtle Breeze Toggle */}
              <button
                type="button"
                onClick={handleCycleBreeze}
                style={{
                  backgroundColor:
                    breezeMode !== 'still' ? theme.accentPrimarySoft : theme.bgPrimary,
                  color: breezeMode !== 'still' ? theme.accentPrimary : theme.textMuted,
                  borderColor: theme.border
                }}
                className="w-8 h-8 rounded-full border flex items-center justify-center transition cursor-pointer"
                title={`Ambient Breeze: ${breezeLabel}`}
                aria-label={`Ambient Breeze: ${breezeLabel}`}
              >
                <Wind className="w-3.5 h-3.5" />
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
          ASYMMETRIC SPLIT HERO SECTION
      ===================================================================== */}
      <section
        id="top"
        className="relative z-20 pt-10 pb-14 sm:pt-16 sm:pb-20 max-w-6xl mx-auto px-4 sm:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={GENTLE_SPRING}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMoodPopoverOpen(true)}
                style={{
                  backgroundColor: theme.accentPrimarySoft,
                  color: theme.accentPrimary
                }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold cursor-pointer hover:opacity-90 transition"
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: theme.accentPrimary }}
                />
                <span>
                  {theme.label} • {formattedTimeStr}
                </span>
              </button>

              <span style={{ color: theme.textMuted }} className="text-xs font-medium">
                MCA Candidate • Tezpur University
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold leading-[1.14] tracking-tight">
              Hi, I&apos;m Reetik Sil.
              <br />
              <span style={{ color: theme.accentPrimary }}>
                Reliable infrastructure
              </span>{' '}
              &amp; applied AI.
            </h1>

            <p
              style={{ color: theme.textMuted }}
              className="text-base sm:text-lg leading-relaxed max-w-2xl"
            >
              I&apos;m an aspiring{' '}
              <strong style={{ color: theme.textPrimary }}>DevOps Engineer</strong> pursuing my MCA in Assam, India, with hands-on work in{' '}
              <strong style={{ color: theme.textPrimary }}>AI/ML and Computer Vision</strong>. Right now, I&apos;m focused on containerized CI/CD workflows, offline-first mobile sync engines, and dermoscopic image segmentation.
            </p>

            {/* Primary Actions & Direct Links */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                style={{
                  backgroundColor: theme.accentPrimary,
                  color: theme.isDark ? '#141E1B' : '#FFFFFF'
                }}
                className="px-5 py-3 rounded-full font-semibold text-sm shadow-xs hover:opacity-95 transition flex items-center gap-2"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                style={{
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                  color: theme.textPrimary
                }}
                className="px-5 py-3 rounded-full border ring-1 ring-black/5 font-semibold text-sm hover:shadow-xs transition"
              >
                Get in Touch
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                {[
                  { icon: Github, label: 'GitHub', href: '#projects' },
                  { icon: Linkedin, label: 'LinkedIn', href: '#contact' },
                  { icon: Mail, label: 'Email', href: '#contact' }
                ].map((s) => {
                  const IconComp = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      title={s.label}
                      aria-label={s.label}
                      style={{
                        backgroundColor: theme.surface,
                        borderColor: theme.border,
                        color: theme.textPrimary
                      }}
                      className="w-10 h-10 rounded-full border ring-1 ring-black/5 flex items-center justify-center hover:opacity-80 transition"
                    >
                      <IconComp className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Clean Editorial Project Quick-Jump Strip */}
            <div
              style={{ borderColor: theme.border }}
              className="pt-5 border-t grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {PROJECTS_CATALOG.map((p) => {
                const accent = getAccentPair(p.accentKey);
                return (
                  <a
                    key={p.id}
                    href="#projects"
                    onClick={() => {
                      setSelectedProjectId(p.id);
                      setProjectViewTab('overview');
                    }}
                    className="group block space-y-1"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        style={{ color: accent.fg }}
                        className="font-mono text-xs font-bold"
                      >
                        {p.num}
                      </span>
                      <span className="text-xs font-bold group-hover:underline truncate">
                        {p.shortTitle}
                      </span>
                    </div>
                    <p style={{ color: theme.textMuted }} className="text-[11px] truncate">
                      {p.status}
                    </p>
                  </a>
                );
              })}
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
                Systems, Sync &amp; Applied Vision
              </h2>
            </div>
            <p style={{ color: theme.textMuted }} className="text-xs sm:text-sm max-w-md">
              Building dependable infrastructure and practical ML pipelines across three active areas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: ShieldCheck,
                title: 'DevOps & Automation',
                tag: 'Infrastructure',
                accentKey: 'primary',
                desc: 'Containerizing services with Docker, automating CI/CD gates in GitHub Actions, and configuring Nginx reverse proxies on Ubuntu.'
              },
              {
                icon: RefreshCw,
                title: 'Offline-First Sync',
                tag: 'Distributed Mobile',
                accentKey: 'tertiary',
                desc: 'Designing SQLite outbox queues, delta batching, and deterministic conflict resolution so field apps stay reliable without connectivity.'
              },
              {
                icon: BrainCircuit,
                title: 'Applied Medical CV',
                tag: 'Deep Learning',
                accentKey: 'secondary',
                desc: 'Combining OpenCV artifact removal, U-Net lesion segmentation, and CNN classification on dermoscopic datasets.'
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
          INTERACTIVE PROJECT CATALOG (MASTER-DETAIL + EXPANDABLE DEMO TAB)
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
              Selected Engineering Work
            </h2>
          </div>
          <p style={{ color: theme.textMuted }} className="text-xs sm:text-sm max-w-md">
            Select a project from the index to inspect its architecture, stack, and interactive demo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Scannable Project Index */}
          <div className="lg:col-span-5 space-y-3">
            {PROJECTS_CATALOG.map((project) => {
              const isSelected = project.id === selectedProject.id;
              const accent = getAccentPair(project.accentKey);
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    setSelectedProjectId(project.id);
                    playSereneChime(soundEnabled, 'spark');
                  }}
                  style={{
                    backgroundColor: isSelected ? theme.surface : theme.bgSecondary,
                    borderColor: isSelected ? accent.fg : theme.border
                  }}
                  className="w-full text-left p-5 rounded-3xl border ring-1 ring-black/5 transition-all cursor-pointer space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        style={{ backgroundColor: accent.bg, color: accent.fg }}
                        className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-bold"
                      >
                        {project.num}
                      </span>
                      <span
                        style={{ color: theme.textMuted }}
                        className="text-[11px] font-mono"
                      >
                        {project.status}
                      </span>
                    </div>
                    <ChevronRight
                      className="w-4 h-4 transition-transform"
                      style={{
                        color: isSelected ? accent.fg : theme.textMuted,
                        transform: isSelected ? 'translateX(2px)' : 'none'
                      }}
                    />
                  </div>

                  <div>
                    <h3 className="text-base font-bold leading-snug">{project.title}</h3>
                    <p style={{ color: theme.textMuted }} className="text-xs mt-1">
                      {project.role}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        style={{
                          backgroundColor: theme.bgPrimary,
                          borderColor: theme.border,
                          color: theme.textMuted
                        }}
                        className="px-2.5 py-0.5 rounded-lg border text-[11px] font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Featured Project Detail & Interactive Preview Tab */}
          <div className="lg:col-span-7">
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
                  <div className="space-y-1.5">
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

                  {/* Overview / Interactive Demo Switcher */}
                  <div
                    style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                    className="p-1 rounded-full border inline-flex items-center gap-1 shrink-0 self-start"
                  >
                    {[
                      { id: 'overview', label: 'Overview' },
                      { id: 'preview', label: 'Interactive Demo', icon: Play }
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
                </div>

                {/* Tab Content */}
                <AnimatePresence mode="wait">
                  {projectViewTab === 'overview' ? (
                    <motion.div
                      key="overview"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={SMOOTH_SPRING}
                      className="space-y-5"
                    >
                      <p
                        style={{ color: theme.textMuted }}
                        className="text-sm sm:text-base leading-relaxed"
                      >
                        {selectedProject.summary}
                      </p>

                      <div
                        style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                        className="p-4 rounded-2xl border space-y-2.5"
                      >
                        <div className="text-xs font-bold uppercase tracking-wider opacity-75">
                          Key Engineering Highlights
                        </div>
                        <ul style={{ color: theme.textMuted }} className="space-y-2 text-xs sm:text-sm">
                          {selectedProject.highlights.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5">
                              <span
                                style={{
                                  color: getAccentPair(selectedProject.accentKey).fg
                                }}
                                className="font-bold mt-0.5"
                              >
                                •
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {selectedProject.stack.map((tag) => (
                          <span
                            key={tag}
                            style={{
                              backgroundColor: theme.bgPrimary,
                              borderColor: theme.border,
                              color: theme.textPrimary
                            }}
                            className="px-3 py-1 rounded-xl border text-xs font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div
                        style={{ borderColor: theme.border }}
                        className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          {selectedProject.links.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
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

                        <button
                          type="button"
                          onClick={() => {
                            setProjectViewTab('preview');
                            playSereneChime(soundEnabled, 'spark');
                          }}
                          style={{ color: theme.accentPrimary }}
                          className="text-xs font-semibold flex items-center gap-1.5 hover:underline cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>Launch Interactive Preview</span>
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={SMOOTH_SPRING}
                    >
                      {selectedProject.id === 'skin-lesion' && (
                        <DermoscopicPipelineExplorer
                          theme={theme}
                          soundEnabled={soundEnabled}
                        />
                      )}
                      {selectedProject.id === 'art-school' && (
                        <ArtSchoolPortalPreview theme={theme} soundEnabled={soundEnabled} />
                      )}
                      {selectedProject.id === 'offline-field' && (
                        <SereneSyncSandbox theme={theme} soundEnabled={soundEnabled} />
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
                { id: 'devops', label: 'DevOps & Cloud' },
                { id: 'aiml', label: 'AI / ML & Vision' },
                { id: 'fullstack', label: 'Full-Stack & Mobile' }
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

          {/* Compact 4-Stage Delivery Pipeline */}
          <div
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            className="rounded-3xl border ring-1 ring-black/5 p-5 sm:p-6 shadow-2xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2 text-xs font-bold">
                <Terminal className="w-4 h-4" style={{ color: theme.accentPrimary }} />
                <span>End-to-End Delivery Flow</span>
              </div>
              <span
                style={{
                  backgroundColor: theme.accentPrimarySoft,
                  color: theme.accentPrimary
                }}
                className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold"
              >
                reproducible &amp; automated
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                {
                  step: '01. Code & Local Queue',
                  tech: 'Git • TypeScript • SQLite',
                  desc: 'Clean commits & offline-resilient client state'
                },
                {
                  step: '02. CI & Model Checks',
                  tech: 'GitHub Actions • PyTest',
                  desc: 'Automated build gates & U-Net metric checks'
                },
                {
                  step: '03. Container Runtime',
                  tech: 'Docker • Linux (Ubuntu)',
                  desc: 'Isolated, reproducible multi-stage images'
                },
                {
                  step: '04. Edge & Observability',
                  tech: 'Nginx • Wireshark • Fastify',
                  desc: 'Reverse proxy routing & packet-level clarity'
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
              Open to DevOps Roles &amp; Collaborations
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
              Let&apos;s connect and build something reliable.
            </h2>

            <p style={{ color: theme.textMuted }} className="text-sm leading-relaxed">
              If you&apos;re hiring for DevOps or infrastructure internships, working on offline-first sync systems, or exploring medical computer vision, feel free to reach out.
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
                  <span className="font-mono">reetik.devops@portfolio.dev</span>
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

              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href="#projects"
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
                  href="#contact"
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

              <div>
                <label className="text-xs font-semibold block mb-1.5">Topic</label>
                <select
                  value={contactState.topic}
                  onChange={(e) => setContactState({ ...contactState, topic: e.target.value })}
                  style={{
                    backgroundColor: theme.bgPrimary,
                    borderColor: theme.border,
                    color: theme.textPrimary
                  }}
                  className="w-full px-4 py-2.5 rounded-2xl border text-xs sm:text-sm focus:outline-none"
                >
                  <option value="DevOps / Cloud Engineering Opportunity">
                    DevOps / Cloud Engineering Opportunity
                  </option>
                  <option value="Offline-First Sync Engine Architecture">
                    Offline-First Sync Engine Architecture
                  </option>
                  <option value="Medical AI / U-Net Computer Vision Collaboration">
                    Medical AI / U-Net Computer Vision Collaboration
                  </option>
                  <option value="Full-Stack Web / CMS Project">
                    Full-Stack Web / CMS Project
                  </option>
                </select>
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
                    <CheckCircle2 className="w-4 h-4" /> Message received — thanks for reaching out!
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
            <span
              style={{
                backgroundColor: theme.accentPrimarySoft,
                color: theme.accentPrimary
              }}
              className="w-7 h-7 rounded-full font-bold flex items-center justify-center"
            >
              RS
            </span>
            <span className="font-semibold">
              Reetik Sil • MCA, Tezpur University • DevOps &amp; AI/ML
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
          CLEAN RESUME SUMMARY MODAL
      ===================================================================== */}
      <AnimatePresence>
        {resumeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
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
              className="w-full max-w-2xl rounded-3xl border p-6 sm:p-8 shadow-xl max-h-[90vh] overflow-y-auto space-y-6"
            >
              <div
                style={{ borderColor: theme.border }}
                className="flex items-start justify-between border-b pb-4"
              >
                <div>
                  <h3 className="text-xl font-bold">Reetik Sil — Resume Snapshot</h3>
                  <p style={{ color: theme.textMuted }} className="text-xs mt-0.5">
                    DevOps Engineering Focus • AI/ML Research • Full-Stack &amp; Offline-First Mobile
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                  className="p-2 rounded-full border cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div
                  style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                  className="p-4 rounded-2xl border space-y-1"
                >
                  <div className="font-bold">Education &amp; Focus</div>
                  <p style={{ color: theme.textMuted }}>
                    Master of Computer Applications (MCA) • Tezpur University, Assam, India. Focused on Cloud/DevOps automation, computer networking, and applied deep learning.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="font-bold">Key Engineering Projects</div>
                  {PROJECTS_CATALOG.map((p) => (
                    <div
                      key={p.id}
                      style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                      className="p-3.5 rounded-2xl border"
                    >
                      <strong>
                        {p.num}. {p.title}:
                      </strong>{' '}
                      <span style={{ color: theme.textMuted }}>{p.summary}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{ borderColor: theme.border }}
                className="pt-4 border-t flex justify-end gap-3"
              >
                <button
                  type="button"
                  onClick={() => window.print()}
                  style={{
                    backgroundColor: theme.accentPrimary,
                    color: theme.isDark ? '#141E1B' : '#FFFFFF'
                  }}
                  className="px-5 py-2.5 rounded-full font-semibold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" /> Print / Save PDF
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}