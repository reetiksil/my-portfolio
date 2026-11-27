import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cloud,
  BrainCircuit,
  RefreshCw,
  CheckCircle2,
  Sparkles,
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
  Sprout,
  Sun,
  Moon,
  ShieldCheck,
  Heart,
  Coffee,
  ChevronDown,
  Smile,
  Volume2,
  VolumeX,
  Terminal,
  Wind,
  Clock,
  Calendar,
  Sliders,
  Eye,
  Layers,
  Database,
  CheckCheck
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

const KINDNESS_NOTES = [
  'Hope your deployments are green and peaceful today 🌿',
  'Remember to unclench your jaw and take a sip of water 💧',
  'Small, steady commits build the most resilient systems ☀️',
  'May your logs be clean and your Assam tea stay warm 🍵',
  'Take a gentle breath — your architecture is coming together ✨'
];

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

    const totalBotanicalCount = isZephyr ? 24 : 16;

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
    const moteCount = isNight ? 22 : isTwilight || isMorning || isSunlit ? 14 : 8;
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
        ? Array.from({ length: isNight ? 36 : 14 }, (_, i) => ({
            x: Math.random() * width,
            y: Math.random() * (height * 0.55),
            r: 0.8 + Math.random() * 1.4,
            phase: Math.random() * Math.PI * 2,
            speed: 0.015 + Math.random() * 0.025
          }))
        : [];

    // Subtle wind current ribbons flowing across the screen
    const ribbons = Array.from({ length: isZephyr ? 4 : 3 }, (_, i) => ({
      id: i,
      yBase: height * (0.18 + i * 0.24),
      phase: i * 2.1,
      speed: (0.008 + i * 0.002) * speedMultiplier,
      amplitude: 28 + i * 10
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

    const initialCreatures = Array.from({ length: 3 }, (_, idx) => {
      const spot = perchSpots[(idx * 2) % perchSpots.length];
      const startPerched = idx === 1;
      return {
        id: `${theme.id}-${idx}`,
        type,
        xPct: startPerched ? spot.xPct : 15 + idx * 32,
        yPct: startPerched ? spot.yPct : 18 + idx * 16,
        targetXPct: spot.xPct,
        targetYPct: spot.yPct,
        state: startPerched ? 'perched' : 'flying', // 'flying' | 'perched'
        facingRight: idx % 2 === 0,
        scale: 0.92 + (idx % 2) * 0.14
      };
    });

    setCreatures(initialCreatures);

    // Autonomous AI loop: creatures smoothly alternate between flying around and sitting/perching
    const interval = setInterval(() => {
      setCreatures((prev) =>
        prev.map((c) => {
          const rand = Math.random();
          if (c.state === 'perched') {
            // 45% chance to take off and fly to a new random sky coordinate or perch
            if (rand < 0.45) {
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
    }, 4600);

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
      ...prev.slice(-4), // cap max active interactive creatures at 5 so UI stays serene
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

const SereneWorkspaceIllustration = ({ theme, soundEnabled, breezeMode }) => {
  const [lampWarmth, setLampWarmth] = useState(true);
  const [plantSprouts, setPlantSprouts] = useState(2);
  const [teaSteaming, setTeaSteaming] = useState(false);
  const [microToast, setMicroToast] = useState(
    'Tip: Click the sky orb, swaying monstera leaves, or cup of Assam tea!'
  );

  const isNight = theme.skyMode === 'night';
  const isGolden = theme.skyMode === 'golden';

  const handleToggleLamp = () => {
    const next = !lampWarmth;
    setLampWarmth(next);
    playSereneChime(soundEnabled, 'spark');
    setMicroToast(
      next
        ? isNight
          ? '🌙 Cozy ambient desk glow & fireflies illuminated.'
          : '☀️ Warm sunbeam & atmospheric window glow active.'
        : '🌤️ Switched to crisp, distraction-free studio light.'
    );
  };

  const handleWaterPlant = () => {
    const nextCount = (plantSprouts % 3) + 1;
    setPlantSprouts(nextCount);
    playSereneChime(soundEnabled, 'chime');
    setMicroToast(
      `🌱 Monstera watered! ${nextCount} happy leaf cluster${nextCount > 1 ? 's' : ''} swaying in the breeze.`
    );
  };

  const handleSipTea = () => {
    setTeaSteaming(true);
    playSereneChime(soundEnabled, 'spark');
    setMicroToast('🍵 Fresh Assam Orthodox tea steaming — ready for calm debugging!');
    setTimeout(() => setTeaSteaming(false), 2600);
  };

  // Gentle wind sway duration synced with breezeMode
  const swayDuration = breezeMode === 'zephyr' ? 2.8 : breezeMode === 'still' ? 0 : 4.2;

  return (
    <div className="relative w-full max-w-[490px] mx-auto select-none">
      {/* Gentle Floating Cloud & CI Status Pill */}
      <motion.div
        animate={{ y: [-4, 4, -4] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          backgroundColor: theme.surfaceElevated,
          borderColor: theme.border,
          color: theme.textPrimary
        }}
        className="absolute -top-3 left-2 sm:left-6 z-20 px-4 py-2 rounded-full border shadow-xs ring-1 ring-black/5 flex items-center gap-2.5 text-xs font-medium"
      >
        <span
          className="w-2.5 h-2.5 rounded-full animate-pulse"
          style={{ backgroundColor: theme.accentPrimary }}
        />
        <span>CI/CD Pipeline: Calm &amp; Passing</span>
      </motion.div>

      {/* Gentle Floating U-Net Segmentation Pill */}
      <motion.div
        animate={{ y: [4, -4, 4] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        style={{
          backgroundColor: theme.surfaceElevated,
          borderColor: theme.border,
          color: theme.textPrimary
        }}
        className="absolute top-12 -right-1 sm:right-2 z-20 px-4 py-2 rounded-full border shadow-xs ring-1 ring-black/5 flex items-center gap-2 text-xs font-medium"
      >
        <Sparkles className="w-3.5 h-3.5" style={{ color: theme.accentSecondary }} />
        <span>U-Net Lesion Mask Ready</span>
      </motion.div>

      {/* Soft Card Container for Illustration */}
      <div
        style={{
          backgroundColor: theme.surface,
          borderColor: theme.border
        }}
        className="rounded-3xl border ring-1 ring-black/5 p-6 sm:p-7 shadow-sm relative overflow-hidden transition-colors duration-700"
      >
        {/* Interactive Sunbeam / Nocturnal Glow Overlay */}
        <AnimatePresence>
          {lampWarmth && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isNight ? 0.35 : 0.48 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                background: `radial-gradient(circle at 76% 22%, ${theme.accentSecondarySoft}, transparent 68%)`
              }}
              className="absolute inset-0 pointer-events-none"
            />
          )}
        </AnimatePresence>

        <svg
          viewBox="0 0 460 355"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto relative z-10"
        >
          {/* Atmospheric Window / Sky Backdrop Orbs */}
          <circle
            cx="335"
            cy="105"
            r={lampWarmth ? '88' : '68'}
            fill={theme.accentSecondarySoft}
            opacity={lampWarmth ? (isNight ? '0.55' : '0.9') : '0.35'}
            className="transition-all duration-700"
          />
          <circle
            cx="145"
            cy="145"
            r="92"
            fill={theme.accentPrimarySoft}
            opacity={isNight ? '0.45' : '0.68'}
            className="transition-all duration-700"
          />

          {/* Interactive Sky Orb: Sun by Day, Golden Orb at Sunset, Crescent Moon & Stars at Night */}
          <g onClick={handleToggleLamp} className="cursor-pointer group">
            <title>Click to toggle atmospheric light glow</title>
            {isNight ? (
              <g>
                <circle
                  cx="372"
                  cy="76"
                  r="20"
                  fill={lampWarmth ? '#E2B86B' : theme.border}
                  className="transition-all duration-500"
                />
                {/* Crescent cutout */}
                <circle
                  cx="380"
                  cy="70"
                  r="16"
                  fill={theme.surface}
                  className="transition-all duration-500"
                />
                {/* Twinkling fireflies / stars */}
                {lampWarmth && (
                  <g fill="#E2B86B">
                    <circle cx="330" cy="58" r="2.2" opacity="0.85" />
                    <circle cx="398" cy="105" r="1.8" opacity="0.7" />
                    <circle cx="310" cy="95" r="2" opacity="0.75" />
                  </g>
                )}
              </g>
            ) : (
              <g>
                <circle
                  cx="372"
                  cy="76"
                  r="22"
                  fill={
                    lampWarmth
                      ? isGolden
                        ? '#E88D57'
                        : '#F6BD60'
                      : theme.border
                  }
                  className="transition-all duration-500 group-hover:scale-110 origin-center"
                />
                {lampWarmth && (
                  <circle
                    cx="372"
                    cy="76"
                    r="31"
                    stroke={isGolden ? '#E88D57' : '#F6BD60'}
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    opacity="0.75"
                  />
                )}
              </g>
            )}
          </g>

          {/* Subtle Animated Wind Ribbon Inside Illustration */}
          {breezeMode !== 'still' && (
            <motion.path
              d="M 38 142 Q 125 124, 210 140 T 412 132"
              stroke={theme.accentPrimary}
              strokeWidth="1.5"
              strokeDasharray="6 6"
              fill="none"
              initial={{ strokeDashoffset: 0, opacity: 0.28 }}
              animate={{ strokeDashoffset: -48, opacity: [0.18, 0.42, 0.18] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
            />
          )}

          {/* Soft Cloud / Telemetry Node in Sky */}
          <g opacity="0.92">
            <rect
              x="56"
              y="56"
              width="96"
              height="34"
              rx="17"
              fill={theme.surfaceElevated}
              stroke={theme.border}
              strokeWidth="2"
            />
            <circle cx="76" cy="73" r="5" fill={theme.accentPrimary} />
            <line
              x1="90"
              y1="73"
              x2="134"
              y2="73"
              stroke={theme.textMuted}
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.45"
            />
          </g>

          {/* Gentle Connecting Flow Curve */}
          <path
            d="M152 73 C210 73, 220 120, 275 120"
            stroke={theme.accentPrimary}
            strokeWidth="2"
            strokeDasharray="5 5"
            opacity="0.55"
          />

          {/* Interactive Botanical Monstera Plant on Left of Desk (Sways with the Breeze!) */}
          <g onClick={handleWaterPlant} className="cursor-pointer">
            <title>Click to nurture the office plant</title>

            {/* Swaying Foliage Group */}
            <motion.g
              style={{ transformOrigin: '94px 240px' }}
              animate={
                breezeMode === 'still'
                  ? { rotate: 0 }
                  : { rotate: [-2.2, 3.8, -1.5, 2.6, -2.2] }
              }
              transition={
                breezeMode === 'still'
                  ? {}
                  : { duration: swayDuration, repeat: Infinity, ease: 'easeInOut' }
              }
            >
              {/* Base Leaves */}
              <path
                d="M94 240 C72 218, 62 191, 76 178 C90 188, 96 214, 94 240 Z"
                fill={theme.accentPrimary}
              />
              <path
                d="M95 240 C115 212, 130 194, 118 176 C100 186, 95 211, 95 240 Z"
                fill={theme.accentPrimary}
                opacity="0.82"
              />
              <path
                d="M94 240 C94 208, 88 172, 98 160 C108 172, 102 208, 94 240 Z"
                fill={theme.accentPrimary}
                opacity="0.95"
              />

              {/* Extra Sprouting Leaves When Clicked */}
              {plantSprouts >= 2 && (
                <path
                  d="M94 235 C66 228, 52 210, 62 198 C76 202, 86 218, 94 235 Z"
                  fill={theme.accentPrimary}
                  opacity="0.75"
                />
              )}
              {plantSprouts >= 3 && (
                <g>
                  <path
                    d="M96 235 C124 226, 138 208, 128 196 C114 202, 104 218, 96 235 Z"
                    fill={theme.accentPrimary}
                    opacity="0.75"
                  />
                  <circle cx="98" cy="152" r="5" fill={theme.accentSecondary} />
                </g>
              )}
            </motion.g>

            {/* Terracotta Pot */}
            <path
              d="M72 248 L116 248 L110 291 C109 294, 105 296, 102 296 L86 296 C83 296, 79 294, 78 291 Z"
              fill={theme.accentSecondary}
              opacity="0.92"
            />
            <rect
              x="68"
              y="240"
              width="52"
              height="10"
              rx="5"
              fill={theme.accentSecondary}
            />
            {/* Happy Little Face on Terracotta Pot */}
            <circle cx="87" cy="270" r="1.8" fill="#FFFFFF" />
            <circle cx="101" cy="270" r="1.8" fill="#FFFFFF" />
            <path
              d="M91 275 C93 278, 96 278, 98 275"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>

          {/* Peaceful Developer Character at Desk */}
          <g>
            {/* Soft Rounded Shoulders / Sweater */}
            <path
              d="M168 296 L180 208 C184 186, 204 176, 235 176 C266 176, 286 186, 290 208 L302 296 Z"
              fill={theme.accentPrimary}
            />
            {/* Collar Detail */}
            <path d="M218 176 L235 200 L252 176 Z" fill={theme.surface} />
            {/* Neck & Head */}
            <rect x="224" y="148" width="22" height="32" rx="10" fill="#F5D6C6" />
            <circle cx="235" cy="130" r="26" fill="#F5D6C6" />
            {/* Warm Relaxed Hair */}
            <path
              d="M208 130 C206 104, 224 94, 242 96 C258 98, 266 112, 261 128 C253 118, 240 114, 225 116 C216 117, 211 123, 208 130 Z"
              fill="#242B28"
            />
            {/* Calm Happy Facial Expression */}
            <path
              d="M224 128 C226 125, 230 125, 232 128"
              stroke="#242B28"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M240 128 C242 125, 246 125, 248 128"
              stroke="#242B28"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M229 140 C233 145, 241 145, 245 140"
              stroke="#242B28"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Rosy Happy Cheeks */}
            <circle cx="220" cy="135" r="3.2" fill={theme.accentSecondary} opacity="0.45" />
            <circle cx="251" cy="135" r="3.2" fill={theme.accentSecondary} opacity="0.45" />
          </g>

          {/* Clean Minimalist Laptop on Desk */}
          <g>
            <rect
              x="182"
              y="220"
              width="106"
              height="68"
              rx="10"
              fill={theme.isDark ? '#141C1A' : theme.textPrimary}
            />
            <rect
              x="188"
              y="226"
              width="94"
              height="56"
              rx="6"
              fill={theme.surface}
              opacity="0.14"
            />
            {/* Glowing Calm Lotus / Node Icon on Laptop Lid */}
            <circle cx="235" cy="254" r="11" fill={theme.accentSecondarySoft} />
            <circle cx="235" cy="254" r="5" fill={theme.accentSecondary} />
            {/* Laptop Base */}
            <rect x="166" y="288" width="138" height="8" rx="4" fill={theme.border} />
          </g>

          {/* Interactive Warm Cup of Assam Tea / Matcha on Right of Desk */}
          <g onClick={handleSipTea} className="cursor-pointer">
            <title>Click to brew fresh Assam tea</title>
            <rect
              x="342"
              y="262"
              width="34"
              height="34"
              rx="9"
              fill={theme.accentTertiarySoft}
              stroke={theme.accentTertiary}
              strokeWidth="2"
            />
            <path
              d="M376 270 C384 270, 384 286, 376 286"
              stroke={theme.accentTertiary}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Gentle Steam Waves */}
            <motion.path
              d="M353 252 C351 246, 357 244, 355 238"
              stroke={theme.accentSecondary}
              strokeWidth={teaSteaming ? '2.8' : '2'}
              strokeLinecap="round"
              animate={{ y: [-1, -4, -1], opacity: [0.55, 0.95, 0.55] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M364 254 C362 248, 368 246, 366 240"
              stroke={theme.accentSecondary}
              strokeWidth={teaSteaming ? '2.8' : '2'}
              strokeLinecap="round"
              animate={{ y: [-1, -5, -1], opacity: [0.45, 0.9, 0.45] }}
              transition={{ duration: 2.7, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            />
            {teaSteaming && (
              <circle cx="359" cy="225" r="5" fill={theme.accentSecondary} />
            )}
          </g>

          {/* Warm Wooden Desk Surface Line */}
          <line
            x1="36"
            y1="297"
            x2="424"
            y2="297"
            stroke={theme.textPrimary}
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.22"
          />
        </svg>

        {/* Interactive Toolbar Chips Inside Illustration Card */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pt-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleToggleLamp}
              style={{
                backgroundColor: lampWarmth ? theme.accentSecondarySoft : theme.bgPrimary,
                color: lampWarmth ? theme.accentSecondary : theme.textMuted,
                borderColor: theme.border
              }}
              className="px-2.5 py-1 rounded-xl border text-[11px] font-semibold flex items-center gap-1 transition cursor-pointer hover:scale-105"
            >
              {isNight ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
              <span>{lampWarmth ? (isNight ? 'Starlight On' : 'Sunbeam On') : 'Soft Shade'}</span>
            </button>

            <button
              type="button"
              onClick={handleWaterPlant}
              style={{
                backgroundColor: theme.accentPrimarySoft,
                color: theme.accentPrimary,
                borderColor: theme.border
              }}
              className="px-2.5 py-1 rounded-xl border text-[11px] font-semibold flex items-center gap-1 transition cursor-pointer hover:scale-105"
            >
              <Sprout className="w-3 h-3" />
              <span>Nurture Plant ({plantSprouts}/3)</span>
            </button>

            <button
              type="button"
              onClick={handleSipTea}
              style={{
                backgroundColor: theme.accentTertiarySoft,
                color: theme.accentTertiary,
                borderColor: theme.border
              }}
              className="px-2.5 py-1 rounded-xl border text-[11px] font-semibold flex items-center gap-1 transition cursor-pointer hover:scale-105"
            >
              <Coffee className="w-3 h-3" />
              <span>Brew Tea</span>
            </button>
          </div>

          <span style={{ color: theme.textMuted }} className="font-mono text-[11px]">
            Tezpur, Assam
          </span>
        </div>

        {/* Gentle Micro-Toast Inside Illustration */}
        <div
          style={{
            backgroundColor: theme.bgPrimary,
            borderColor: theme.border,
            color: theme.textMuted
          }}
          className="mt-2.5 px-3.5 py-2 rounded-2xl border text-[11px] flex items-center justify-between gap-2"
        >
          <span className="truncate">{microToast}</span>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// CORE SKILLS DATA (CATEGORIZED & CONTEXTUALIZED)
// ============================================================================

const SKILLS_GARDEN = [
  // DevOps & Cloud
  {
    name: 'Linux (Ubuntu)',
    category: 'devops',
    tag: 'DevOps & Cloud',
    status: 'Daily Driver',
    note: 'System administration, process orchestration, permissions & shell environments'
  },
  {
    name: 'Docker',
    category: 'devops',
    tag: 'DevOps & Cloud',
    status: 'Core Containerization',
    note: 'Containerized services, multi-stage builds & reproducible ML/Web runtimes'
  },
  {
    name: 'CI/CD (GitHub Actions)',
    category: 'devops',
    tag: 'DevOps & Cloud',
    status: 'Automated Pipelines',
    note: 'Automated build pipelines, linting gates & reliable deployment workflows'
  },
  {
    name: 'Nginx',
    category: 'devops',
    tag: 'DevOps & Cloud',
    status: 'Edge & Proxy',
    note: 'Reverse proxy configuration, static asset serving & load balancing'
  },
  {
    name: 'Mininet & Wireshark',
    category: 'devops',
    tag: 'DevOps & Cloud',
    status: 'Network Labs',
    note: 'Virtual network topology simulation, packet inspection & protocol debugging'
  },
  {
    name: 'Git & Bash Scripting',
    category: 'devops',
    tag: 'DevOps & Cloud',
    status: 'Workflow Automation',
    note: 'Version control workflows, automation scripts & developer tooling'
  },

  // AI / ML & Data
  {
    name: 'Python',
    category: 'aiml',
    tag: 'AI / ML & Data',
    status: 'Primary ML Stack',
    note: 'Primary language for deep learning pipelines, data processing & automation'
  },
  {
    name: 'U-Net Segmentation',
    category: 'aiml',
    tag: 'AI / ML & Data',
    status: 'Minor Project',
    note: 'Encoder-decoder biomedical image segmentation for skin lesion boundaries'
  },
  {
    name: 'CNNs & Deep Learning',
    category: 'aiml',
    tag: 'AI / ML & Data',
    status: 'Vision Models',
    note: 'Multi-class feature extraction & malignancy classification models'
  },
  {
    name: 'Dermoscopic CV Pipeline',
    category: 'aiml',
    tag: 'AI / ML & Data',
    status: 'OpenCV Preprocessing',
    note: 'Hair artifact removal, illumination normalization & ROI mask generation'
  },
  {
    name: 'DBSCAN & K-Means',
    category: 'aiml',
    tag: 'AI / ML & Data',
    status: 'Pattern Discovery',
    note: 'Unsupervised clustering, density analysis & pattern discovery'
  },
  {
    name: 'Kaggle GPU Workflows',
    category: 'aiml',
    tag: 'AI / ML & Data',
    status: 'Cloud Training',
    note: 'Cloud GPU model training, experiment tracking & dataset management'
  },

  // Full-Stack & Mobile
  {
    name: 'React & Tailwind CSS',
    category: 'fullstack',
    tag: 'Full-Stack & Mobile',
    status: 'UI Architecture',
    note: 'Clean, accessible component architectures & responsive web portals'
  },
  {
    name: 'React Native',
    category: 'fullstack',
    tag: 'Full-Stack & Mobile',
    status: 'Field App Client',
    note: 'Cross-platform mobile apps engineered for offline-first field usage'
  },
  {
    name: 'Node.js, Express & Fastify',
    category: 'fullstack',
    tag: 'Full-Stack & Mobile',
    status: 'Sync & CMS APIs',
    note: 'High-throughput REST APIs, sync endpoints & authentication middleware'
  },
  {
    name: 'TypeScript',
    category: 'fullstack',
    tag: 'Full-Stack & Mobile',
    status: 'Type-Safe Contracts',
    note: 'Type-safe data contracts between mobile clients and backend sync servers'
  },
  {
    name: 'SQLite (Local Outbox)',
    category: 'fullstack',
    tag: 'Full-Stack & Mobile',
    status: 'Offline Storage',
    note: 'Embedded mobile persistence & offline mutation queues'
  },
  {
    name: 'MySQL & MongoDB',
    category: 'fullstack',
    tag: 'Full-Stack & Mobile',
    status: 'Cloud Persistence',
    note: 'Relational & document stores for CMS platforms and cloud state'
  }
];

// ============================================================================
// CLEAN, TACTILE PROJECT SANDBOXES (ZERO AI CLUTTER, ULTRA-SMOOTH SPRINGS)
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
// MAIN PORTFOLIO APPLICATION
// ============================================================================

export default function App() {
  // Live Device Clock & Auto Time-Sync State
  const [liveDate, setLiveDate] = useState(() => new Date());
  const [autoTimeSync, setAutoTimeSync] = useState(true);
  const [manualMoodKey, setManualMoodKey] = useState('matcha');
  const [simulatedHour, setSimulatedHour] = useState(null); // null = use real device time

  // Breeze, Living Creatures & Ambient Controls
  const [breezeMode, setBreezeMode] = useState('gentle'); // 'gentle' | 'zephyr' | 'still'
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [summonTrigger, setSummonTrigger] = useState(0);
  const [creatureStatusToast, setCreatureStatusToast] = useState('');

  // Navigation & UI Popovers
  const [activeNav, setActiveNav] = useState('top');
  const [moodPopoverOpen, setMoodPopoverOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Joy & Kindness Micro-Interactions
  const [joyCount, setJoyCount] = useState(142);
  const [joyBursts, setJoyBursts] = useState([]);
  const [kindnessIndex, setKindnessIndex] = useState(0);

  // Skill Filter & Contact Form
  const [skillFilter, setSkillFilter] = useState('all');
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

  // Compute current effective hour (either live device time or Time-Travel slider preview)
  const deviceHourFloat = liveDate.getHours() + liveDate.getMinutes() / 60;
  const effectiveHourFloat = simulatedHour !== null ? simulatedHour : deviceHourFloat;

  // Determine active mood key seamlessly
  const activeMoodKey = useMemo(() => {
    if (autoTimeSync) {
      return getMoodKeyForHour(effectiveHourFloat);
    }
    return manualMoodKey;
  }, [autoTimeSync, effectiveHourFloat, manualMoodKey]);

  const theme = MOOD_THEMES[activeMoodKey] || MOOD_THEMES.matcha;
  const seasonMeta = useMemo(() => getSeasonMetadata(liveDate), [liveDate]);

  // Formatted date & time strings for live atmospheric badge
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

  // Track active section smoothly on scroll
  useEffect(() => {
    const sectionIds = ['top', 'philosophy', 'projects', 'skills', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 240;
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

  const visibleSkills =
    skillFilter === 'all'
      ? SKILLS_GARDEN
      : SKILLS_GARDEN.filter((s) => s.category === skillFilter);

  const handleCycleBreeze = () => {
    const order = ['gentle', 'zephyr', 'still'];
    const next = order[(order.indexOf(breezeMode) + 1) % order.length];
    setBreezeMode(next);
    playSereneChime(soundEnabled, 'breeze');
  };

  const handleSummonCreature = () => {
    if (breezeMode === 'still') {
      setBreezeMode('gentle');
    }
    setSummonTrigger((prev) => prev + 1);
    playCreatureSound(soundEnabled, theme.creatureType || 'bird');
    setCreatureStatusToast(`Called a ${theme.creatureName}! Click flying creatures to hear them.`);
    setTimeout(() => setCreatureStatusToast(''), 3500);
  };

  const handleCreatureNote = (cType) => {
    const messages = {
      bird: '🐦 Morning songbird chirped a cheerful melody!',
      mejiro: '🌸 Sakura Mejiro sang among the cherry blossoms!',
      bat: '🦇 Nocturnal bat sent a friendly ultrasonic sonar ping!',
      owl: '🦉 Cozy night owl hooted softly from the pine branch!',
      butterfly: '🦋 Swallowtail butterfly chimed a golden harp arpeggio!',
      dragonfly: '🎐 Amber dragonfly zipped across the golden hour breeze!',
      moth: '🌙 Twilight luna moth chimed a dreamy celesta bell!',
      sun: '☀️ Morning sun radiated a warm harmonic chord!'
    };
    setCreatureStatusToast(messages[cType] || '✨ Nature responded!');
    setTimeout(() => setCreatureStatusToast(''), 3400);
  };

  const handleSparkJoy = () => {
    setJoyCount((prev) => prev + 1);
    playSereneChime(soundEnabled, 'chime');
    const burstId = Date.now() + Math.random();
    setJoyBursts((prev) => [...prev, burstId]);
    setTimeout(() => {
      setJoyBursts((prev) => prev.filter((id) => id !== burstId));
    }, 1100);
  };

  const handleCycleKindness = () => {
    setKindnessIndex((prev) => (prev + 1) % KINDNESS_NOTES.length);
    playSereneChime(soundEnabled, 'spark');
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('reetik.devops@portfolio.dev');
    setCopiedEmail(true);
    playSereneChime(soundEnabled, 'spark');
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleQuickTemplateNote = (templateType) => {
    playSereneChime(soundEnabled, 'spark');
    const sender = contactState.name.trim() || 'there';
    const templates = {
      devops: `Hi Reetik! I came across your portfolio and loved your calm approach to DevOps, Docker containerization, and GitHub Actions CI/CD. Would love to connect regarding an engineering opportunity.`,
      sync: `Hi Reetik! Your work on the Local-to-Server SQLite Sync Engine for the Offline-First Field Platform caught my eye. Let's chat about distributed mobile architecture!`,
      aiml: `Hi Reetik! Really impressed by your U-Net Skin Lesion Segmentation & CNN classification pipeline. Would love to exchange notes on medical computer vision workflows.`
    };
    setContactState((prev) => ({
      ...prev,
      message: templates[templateType] || templates.devops
    }));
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
    { id: 'top', label: 'Home' },
    { id: 'philosophy', label: 'Mindset' },
    { id: 'projects', label: 'Projects (3)' },
    { id: 'skills', label: 'Skill Garden' },
    { id: 'contact', label: 'Contact' }
  ];

  const breezeLabel =
    breezeMode === 'gentle'
      ? 'Gentle Breeze'
      : breezeMode === 'zephyr'
      ? 'Autumn Zephyr'
      : 'Calm & Still';

  return (
    <div
      style={{
        backgroundColor: theme.bgPrimary,
        color: theme.textPrimary
      }}
      className="min-h-screen relative transition-colors duration-700 font-sans antialiased selection:bg-emerald-200 selection:text-emerald-950"
    >
      {/* Load Harmonious Rounded Sans & Monospace Fonts */}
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

      {/* =====================================================================
          60FPS AMBIENT CALM BREEZE, BLOSSOMS & INTERACTIVE CREATURES LAYER
      ===================================================================== */}
      <CalmBreezeCanvas theme={theme} breezeMode={breezeMode} />
      <InteractiveCreaturesLayer
        theme={theme}
        soundEnabled={soundEnabled}
        breezeMode={breezeMode}
        summonTrigger={summonTrigger}
        onCreatureNote={handleCreatureNote}
      />

      {/* =====================================================================
          FLOATING GLASSMORPHIC PILL NAVBAR (TIME-SYNCED & BUTTER-SMOOTH)
      ===================================================================== */}
      <header className="sticky top-4 z-50 px-3 sm:px-6 pointer-events-none">
        <div className="max-w-5xl mx-auto flex items-center justify-center">
          <div
            style={{
              backgroundColor: theme.isDark ? 'rgba(35, 49, 45, 0.86)' : 'rgba(255, 255, 255, 0.86)',
              borderColor: theme.border
            }}
            className="pointer-events-auto w-full rounded-full backdrop-blur-md border ring-1 ring-black/5 shadow-sm px-3 sm:px-4 py-2 flex items-center justify-between gap-2 transition-colors duration-700"
          >
            {/* Brand Identity Pill */}
            <a
              href="#top"
              onClick={() => setActiveNav('top')}
              className="flex items-center gap-2.5 pl-1 pr-2 py-0.5 rounded-full group shrink-0"
            >
              <div
                style={{
                  backgroundColor: theme.accentPrimarySoft,
                  color: theme.accentPrimary
                }}
                className="w-9 h-9 rounded-full flex items-center justify-center font-extrabold text-xs shadow-2xs transition-transform duration-300 group-hover:scale-105"
              >
                RS
              </div>
              <div className="hidden sm:block">
                <span className="font-bold text-sm tracking-tight block leading-tight">
                  Reetik Sil
                </span>
                <span
                  style={{ color: theme.textMuted }}
                  className="text-[10px] font-medium block leading-none"
                >
                  DevOps &amp; AI/ML
                </span>
              </div>
            </a>

            {/* Desktop Sliding Pill Navigation Links */}
            <nav className="hidden lg:flex items-center gap-0.5 p-1 rounded-full">
              {navItems.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setActiveNav(item.id)}
                    style={{
                      color: isActive ? theme.textPrimary : theme.textMuted
                    }}
                    className="relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors flex items-center gap-1.5"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={SMOOTH_SPRING}
                        style={{
                          backgroundColor: theme.accentPrimarySoft
                        }}
                        className="absolute inset-0 rounded-full -z-10"
                      />
                    )}
                    <span
                      style={{
                        color: isActive ? theme.accentPrimary : undefined
                      }}
                    >
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </nav>

            {/* Right Controls: Time-Synced Mood Popover, Breeze Toggle, Audio & Resume */}
            <div className="flex items-center gap-1.5 shrink-0">
              {/* Time-Synced Mood & Atmosphere Popover Button */}
              <div className="relative" ref={moodPopoverRef}>
                <button
                  type="button"
                  onClick={() => setMoodPopoverOpen(!moodPopoverOpen)}
                  style={{
                    backgroundColor: theme.bgPrimary,
                    borderColor: theme.border,
                    color: theme.textPrimary
                  }}
                  className="px-3 py-1.5 rounded-full border text-xs font-semibold flex items-center gap-2 hover:shadow-2xs transition cursor-pointer"
                  title="Time-Synced Mood & Atmosphere Settings"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: theme.swatch }}
                  />
                  <span className="hidden md:inline truncate max-w-[130px]">
                    {autoTimeSync ? `Auto • ${ formattedTimeStr }` : theme.label.split(' ')[0]}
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
                      {/* Live Device Date/Time Header & Auto-Sync Toggle */}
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
                            {autoTimeSync ? 'Auto Sync ON' : 'Manual'}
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

                        {/* Time-Travel Preview Slider */}
                        <div className="pt-1 space-y-1">
                          <div className="flex items-center justify-between text-[10px]">
                            <span style={{ color: theme.textMuted }}>
                              Time-Travel Preview Slider:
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
                              setSimulatedHour( parseFloat(e.target.value) );
                            }}
                            className="w-full accent-emerald-600 cursor-pointer h-1.5 rounded-lg"
                          />
                        </div>
                      </div>

                      {/* 6 Moods Selector List */}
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
                                  <div className="font-semibold leading-tight flex items-center gap-1.5">
                                    <span className="truncate">{m.label}</span>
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

              {/* Breeze & Floating Leaves Intensity Toggle */}
              <button
                type="button"
                onClick={handleCycleBreeze}
                style={{
                  backgroundColor:
                    breezeMode !== 'still' ? theme.accentPrimarySoft : theme.bgPrimary,
                  color: breezeMode !== 'still' ? theme.accentPrimary : theme.textMuted,
                  borderColor: theme.border
                }}
                className="px-2.5 py-1.5 rounded-full border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer hover:scale-105"
                title={`Breeze Animation: ${breezeLabel} (Click to cycle Gentle / Zephyr / Still)`}
              >
                <Wind className="w-3.5 h-3.5" />
                <span className="hidden xl:inline text-[11px]">{breezeLabel.split(' ')[0]}</span>
              </button>

              {/* Subtle Interactive Serene Chime Button */}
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
                className="w-8 h-8 rounded-full border flex items-center justify-center transition cursor-pointer hover:scale-105"
                title={
                  soundEnabled
                    ? 'Serene UI Chimes On (Click to mute)'
                    : 'Serene UI Chimes Muted (Click to enable)'
                }
              >
                {soundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5" />
                )}
              </button>

              {/* Clean Pill Resume CTA */}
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
                className="hidden sm:flex px-4 py-1.5 rounded-full text-xs font-semibold items-center gap-1.5 shadow-2xs hover:opacity-95 transition cursor-pointer"
              >
                <span>Resume</span>
                <Download className="w-3 h-3" />
              </button>

              {/* Mobile Drawer Toggle */}
              <button
                type="button"
                onClick={() => setMobileNavOpen(!mobileNavOpen)}
                style={{
                  backgroundColor: theme.bgPrimary,
                  borderColor: theme.border
                }}
                className="lg:hidden p-2 rounded-full border cursor-pointer"
                aria-label="Toggle Menu"
              >
                {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Smooth Collapsible Floating Mobile Menu Drawer */}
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
              className="pointer-events-auto lg:hidden max-w-md mx-auto mt-2 rounded-3xl backdrop-blur-md border ring-1 ring-black/5 shadow-lg p-5 space-y-4"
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
                      className="px-3.5 py-2.5 rounded-2xl border text-xs font-semibold flex items-center gap-1.5"
                    >
                      <span>{item.label}</span>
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
          HERO SECTION (BREATHING ROOM, CALM TYPOGRAPHY & INTERACTIVE WORKSPACE)
      ===================================================================== */}
      <section
        id="top"
        className="relative z-20 pt-10 pb-16 sm:pt-14 sm:pb-20 max-w-6xl mx-auto px-4 sm:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Hero Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={GENTLE_SPRING}
            className="lg:col-span-7 space-y-6"
          >
            {/* Live Time-Synced Atmosphere Pill, Ecosystem Badge & Kindness Note */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setMoodPopoverOpen(true)}
                style={{
                  backgroundColor: theme.accentPrimarySoft,
                  color: theme.accentPrimary
                }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold hover:opacity-90 transition cursor-pointer"
                title="Click to switch between the 6 living ecosystems or preview different hours"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>
                  {formattedDateStr} • {formattedTimeStr} • {theme.ecosystemBadge}
                </span>
              </button>

              <button
                type="button"
                onClick={handleSummonCreature}
                style={{
                  backgroundColor: theme.accentSecondarySoft,
                  color: theme.accentSecondary
                }}
                className="px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 hover:scale-105 transition cursor-pointer"
                title={`Summon another ${theme.creatureName} and hear its sound`}
              >
                <span>{theme.creatureEmoji}</span>
                <span>Call {theme.creatureName.split(' ').pop()}</span>
              </button>

              <button
                type="button"
                onClick={handleCycleKindness}
                style={{
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                  color: theme.textMuted
                }}
                className="px-3.5 py-1.5 rounded-full border ring-1 ring-black/5 text-xs font-medium flex items-center gap-1.5 hover:shadow-2xs transition cursor-pointer"
                title="Click for another friendly note"
              >
                <Smile className="w-3.5 h-3.5" style={{ color: theme.accentSecondary }} />
                <span>{creatureStatusToast || KINDNESS_NOTES[kindnessIndex]}</span>
              </button>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[46px] font-extrabold leading-[1.16] tracking-tight">
              Hi, I&apos;m Reetik Sil.
              <br />
              <span style={{ color: theme.accentPrimary }}>
                Crafting calm, reliable infrastructure
              </span>{' '}
              &amp; thoughtful intelligence.
            </h1>

            <p
              style={{ color: theme.textMuted }}
              className="text-base sm:text-lg leading-relaxed max-w-2xl"
            >
              I&apos;m an aspiring{' '}
              <strong style={{ color: theme.textPrimary }}>DevOps Engineer</strong> pursuing my MCA at Tezpur University, India with a joyful curiosity for{' '}
              <strong style={{ color: theme.textPrimary }}>AI/ML and Computer Vision</strong>. I love making complex systems feel peaceful and dependable—whether that&apos;s architecting an offline-first mobile sync engine, automating container pipelines, or segmenting medical images with deep learning.
            </p>

            {/* Quick Overview Pills of the 3 Current Projects */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                {
                  num: '01',
                  label: 'Skin Lesion AI',
                  sub: 'U-Net & CNN Minor Project',
                  bg: theme.accentPrimarySoft,
                  fg: theme.accentPrimary
                },
                {
                  num: '02',
                  label: 'Art School Portal',
                  sub: 'Public Ready • Admin CMS',
                  bg: theme.accentSecondarySoft,
                  fg: theme.accentSecondary
                },
                {
                  num: '03',
                  label: 'Offline Field App',
                  sub: 'Sync Engine & DevOps Lead',
                  bg: theme.accentTertiarySoft,
                  fg: theme.accentTertiary
                }
              ].map((pill) => (
                <motion.a
                  whileHover={{ y: -3 }}
                  transition={SMOOTH_SPRING}
                  key={pill.num}
                  href="#projects"
                  style={{
                    backgroundColor: theme.surface,
                    borderColor: theme.border
                  }}
                  className="p-3.5 rounded-3xl border ring-1 ring-black/5 shadow-2xs hover:shadow-md transition-shadow flex items-start gap-3 group"
                >
                  <span
                    style={{ backgroundColor: pill.bg, color: pill.fg }}
                    className="w-8 h-8 rounded-2xl font-mono text-xs font-bold flex items-center justify-center shrink-0"
                  >
                    {pill.num}
                  </span>
                  <div>
                    <div className="text-xs font-bold flex items-center gap-1">
                      <span>{pill.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div style={{ color: theme.textMuted }} className="text-[11px] mt-0.5">
                      {pill.sub}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Warm Action Buttons & Social Links */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                style={{
                  backgroundColor: theme.accentPrimary,
                  color: theme.isDark ? '#141E1B' : '#FFFFFF'
                }}
                className="px-6 py-3.5 rounded-full font-semibold text-sm shadow-xs hover:opacity-95 transition flex items-center gap-2"
              >
                <span>Explore Active Projects</span>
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
                Say Hello
              </a>

              <div className="flex items-center gap-2 ml-auto sm:ml-2">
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
                      style={{
                        backgroundColor: theme.surface,
                        borderColor: theme.border,
                        color: theme.textPrimary
                      }}
                      className="w-11 h-11 rounded-full border ring-1 ring-black/5 flex items-center justify-center hover:scale-105 transition-transform shadow-2xs"
                    >
                      <IconComp className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Illustration Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={GENTLE_SPRING}
            className="lg:col-span-5"
          >
            <SereneWorkspaceIllustration
              theme={theme}
              soundEnabled={soundEnabled}
              breezeMode={breezeMode}
            />
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          "DAILY LITTLE JOYS & ATMOSPHERE" BENTO STRIP (CHEERFUL & HUMAN)
      ===================================================================== */}
      <section className="relative z-20 max-w-6xl mx-auto px-4 sm:px-8 pb-16">
        <div
          style={{
            backgroundColor: theme.surface,
            borderColor: theme.border
          }}
          className="rounded-3xl border ring-1 ring-black/5 p-4 sm:p-5 shadow-2xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-center transition-colors duration-700"
        >
          {/* Joy Item 1: Currently Brewing */}
          <div
            style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
            className="p-3.5 rounded-2xl border flex items-center gap-3"
          >
            <div
              style={{
                backgroundColor: theme.accentSecondarySoft,
                color: theme.accentSecondary
              }}
              className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 text-base"
            >
              🍵
            </div>
            <div className="min-w-0">
              <span
                style={{ color: theme.textMuted }}
                className="text-[10px] font-bold uppercase tracking-wider block"
              >
                Currently Brewing
              </span>
              <span className="text-xs font-bold truncate block">
                Warm Assam Orthodox Tea
              </span>
            </div>
          </div>

          {/* Joy Item 2: Interactive Living Creature Companion */}
          <button
            type="button"
            onClick={handleSummonCreature}
            style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
            className="p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-left hover:scale-[1.01] transition cursor-pointer"
            title={theme.creaturePrompt}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                style={{
                  backgroundColor: theme.accentPrimarySoft,
                  color: theme.accentPrimary
                }}
                className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 text-base"
              >
                {theme.creatureEmoji}
              </div>
              <div className="min-w-0">
                <span
                  style={{ color: theme.textMuted }}
                  className="text-[10px] font-bold uppercase tracking-wider block"
                >
                  Living Companion
                </span>
                <span className="text-xs font-bold truncate block">
                  {theme.creatureName}
                </span>
              </div>
            </div>
            <span
              style={{ color: theme.accentPrimary }}
              className="text-[10px] font-mono font-semibold shrink-0"
            >
              + Call
            </span>
          </button>

          {/* Joy Item 3: Interactive Breeze Mode Switcher */}
          <button
            type="button"
            onClick={handleCycleBreeze}
            style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
            className="p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-left hover:scale-[1.01] transition cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                style={{
                  backgroundColor: theme.accentTertiarySoft,
                  color: theme.accentTertiary
                }}
                className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 text-base"
              >
                🍃
              </div>
              <div className="min-w-0">
                <span
                  style={{ color: theme.textMuted }}
                  className="text-[10px] font-bold uppercase tracking-wider block"
                >
                  Ambient Wind
                </span>
                <span className="text-xs font-bold truncate block">{breezeLabel}</span>
              </div>
            </div>
            <span
              style={{ color: theme.accentTertiary }}
              className="text-[10px] font-mono font-semibold shrink-0"
            >
              Switch
            </span>
          </button>

          {/* Joy Item 4: Interactive "Send Good Vibes" Button */}
          <div className="relative">
            <button
              type="button"
              onClick={handleSparkJoy}
              style={{
                backgroundColor: theme.accentPrimarySoft,
                color: theme.accentPrimary,
                borderColor: theme.border
              }}
              className="w-full p-3.5 rounded-2xl border flex items-center justify-between gap-2 hover:scale-[1.02] active:scale-[0.99] transition cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-base">✨</span>
                <div className="text-left">
                  <span className="text-xs font-bold block leading-tight">
                    Send Good Vibes
                  </span>
                  <span className="text-[10px] opacity-80 block">
                    Tap for a high-five!
                  </span>
                </div>
              </div>
              <span
                style={{ backgroundColor: theme.surface, color: theme.accentPrimary }}
                className="px-2.5 py-1 rounded-full font-mono text-xs font-bold shadow-2xs"
              >
                +{joyCount}
              </span>
            </button>

            {/* Clean SVG Sparkle Burst */}
            <AnimatePresence>
              {joyBursts.map((id) => (
                <motion.div
                  key={id}
                  initial={{ opacity: 1, y: 0, scale: 0.7 }}
                  animate={{ opacity: 0, y: -42, scale: 1.15 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  className="pointer-events-none absolute -top-3 right-6 flex items-center gap-1 text-xs font-bold"
                  style={{ color: theme.accentSecondary }}
                >
                  <span>✨</span>
                  <span>+1 Joy!</span>
                  <span>🍃</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PHILOSOPHY / DEVOPS + AI MINDSET (3 AIRY CARDS)
      ===================================================================== */}
      <section
        id="philosophy"
        style={{ backgroundColor: theme.bgSecondary, borderColor: theme.border }}
        className="relative z-20 py-20 border-y transition-colors duration-700"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-12 space-y-2">
            <span
              style={{ color: theme.accentPrimary }}
              className="text-xs font-semibold uppercase tracking-wider"
            >
              Engineering Philosophy
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              Where DevOps reliability meets AI/ML curiosity
            </h2>
            <p style={{ color: theme.textMuted }} className="text-sm sm:text-base">
              Good infrastructure should feel like a calm morning breeze—quietly automating the repetitive so teams and models can thrive.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'Calm, Automated Operations',
                badge: 'DevOps Goal',
                accent: theme.accentPrimary,
                softBg: theme.accentPrimarySoft,
                desc: 'From Dockerizing services to setting up GitHub Actions CI/CD and Nginx reverse proxies, I focus on repeatable deployments that eliminate last-minute stress.'
              },
              {
                icon: RefreshCw,
                title: 'Resilient Offline-First Sync',
                badge: 'Distributed Systems',
                accent: theme.accentTertiary,
                softBg: theme.accentTertiarySoft,
                desc: 'Real-world field networks drop out. I design SQLite outbox queues, delta synchronization pipelines, and deterministic conflict resolution so no user data is ever lost.'
              },
              {
                icon: BrainCircuit,
                title: 'Applied Computer Vision & ML',
                badge: 'AI/ML Exploration',
                accent: theme.accentSecondary,
                softBg: theme.accentSecondarySoft,
                desc: 'Exploring medical imaging with U-Net lesion segmentation and CNN classification teaches me how data quality, GPU workflows, and model pipelines come together.'
              }
            ].map((card, i) => {
              const IconComp = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true }}
                  transition={{ ...SMOOTH_SPRING, delay: i * 0.08 }}
                  style={{
                    backgroundColor: theme.surface,
                    borderColor: theme.border
                  }}
                  className="p-7 rounded-3xl border ring-1 ring-black/5 shadow-2xs flex flex-col justify-between space-y-5 transition-colors duration-700"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        style={{ backgroundColor: card.softBg, color: card.accent }}
                        className="w-12 h-12 rounded-2xl flex items-center justify-center"
                      >
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span
                        style={{ backgroundColor: card.softBg, color: card.accent }}
                        className="px-3 py-1 rounded-full text-xs font-semibold"
                      >
                        {card.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold">{card.title}</h3>
                    <p style={{ color: theme.textMuted }} className="text-sm leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          FEATURED PROJECTS (THE 3 PROJECTS WITH TACTILE LOCAL SANDBOXES)
      ===================================================================== */}
      <section id="projects" className="relative z-20 py-24 max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div className="space-y-2 max-w-xl">
            <span
              style={{ color: theme.accentPrimary }}
              className="text-xs font-semibold uppercase tracking-wider"
            >
              Active Work &amp; Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Three Projects in Motion
            </h2>
          </div>
          <p style={{ color: theme.textMuted }} className="text-sm max-w-md">
            Each project card features a tactile, interactive architecture sandbox so you can explore the pipeline and state flow directly.
          </p>
        </div>

        <div className="space-y-12">
          {/* PROJECT 01: SKIN LESION SEGMENTATION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={GENTLE_SPRING}
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            className="rounded-3xl border ring-1 ring-black/5 p-6 sm:p-10 shadow-xs transition-colors duration-700"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    style={{
                      backgroundColor: theme.accentPrimarySoft,
                      color: theme.accentPrimary
                    }}
                    className="px-3 py-1 rounded-full text-xs font-bold"
                  >
                    Project 01 • Course Minor Project
                  </span>
                  <span
                    style={{
                      backgroundColor: theme.bgSecondary,
                      color: theme.textMuted
                    }}
                    className="px-3 py-1 rounded-full font-mono text-[11px] font-medium"
                  >
                    Active Research
                  </span>
                </div>

                <h3 className="text-2xl font-bold leading-snug">
                  Skin Lesion Segmentation &amp; Cancer Classification
                </h3>

                <p style={{ color: theme.textMuted }} className="text-sm leading-relaxed">
                  An end-to-end medical computer vision pipeline using dermoscopic datasets (ISIC / HAM10000). Combines automated hair artifact removal and illumination correction with a{' '}
                  <strong style={{ color: theme.textPrimary }}>U-Net segmentation model</strong> and a{' '}
                  <strong style={{ color: theme.textPrimary }}>multi-class CNN classifier</strong>.
                </p>

                <ul style={{ color: theme.textMuted }} className="space-y-2 text-xs sm:text-sm pt-1">
                  <li className="flex items-start gap-2">
                    <span style={{ color: theme.accentPrimary }} className="font-bold">•</span>
                    <span>
                      Preprocessing: Morphological black-hat filtering &amp; OpenCV inpainting for clean dermoscopic frames.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span style={{ color: theme.accentPrimary }} className="font-bold">•</span>
                    <span>
                      Segmentation &amp; Classification: Pixel-level lesion mask generation followed by malignancy classification on Kaggle GPU workflows.
                    </span>
                  </li>
                </ul>

                <div className="pt-2 flex flex-wrap gap-2">
                  {['Python', 'U-Net', 'CNNs', 'OpenCV', 'Dermoscopic Datasets', 'Kaggle GPU'].map(
                    (tag) => (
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
                    )
                  )}
                </div>
              </div>

              <div className="lg:col-span-7">
                <DermoscopicPipelineExplorer theme={theme} soundEnabled={soundEnabled} />
              </div>
            </div>
          </motion.div>

          {/* PROJECT 02: KRISHNAPRIYA ARTISTRY — ART & CRAFT SCHOOL WEBSITE & ADMIN PORTAL */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={GENTLE_SPRING}
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            className="rounded-3xl border ring-1 ring-black/5 p-6 sm:p-10 shadow-xs transition-colors duration-700"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    style={{
                      backgroundColor: theme.accentSecondarySoft,
                      color: theme.accentSecondary
                    }}
                    className="px-3 py-1 rounded-full text-xs font-bold"
                  >
                    Project 02 • Full-Stack Web &amp; CMS
                  </span>
                  <span
                    style={{
                      backgroundColor: theme.accentPrimarySoft,
                      color: theme.accentPrimary
                    }}
                    className="px-3 py-1 rounded-full font-mono text-[11px] font-semibold"
                  >
                    Public View 95% Ready
                  </span>
                </div>

                <h3 className="text-2xl font-bold leading-snug">
                  Krishnapriya Artistry — Art &amp; Craft School Website &amp; Admin Portal
                </h3>

                <p style={{ color: theme.textMuted }} className="text-sm leading-relaxed">
                  A warm, inviting digital home for an Art &amp; Craft institution. The{' '}
                  <strong style={{ color: theme.textPrimary }}>public showcase portal is almost ready</strong>{' '}
                  with course galleries, workshop schedules, and student exhibitions, while the{' '}
                  <strong style={{ color: theme.textPrimary }}>Admin Studio CMS</strong> is being built for seamless inventory and enrollment management.
                </p>

                <ul style={{ color: theme.textMuted }} className="space-y-2 text-xs sm:text-sm pt-1">
                  <li className="flex items-start gap-2">
                    <span style={{ color: theme.accentSecondary }} className="font-bold">•</span>
                    <span>
                      Public Experience: Responsive exhibition galleries, structured art programs, and student inquiry flows.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span style={{ color: theme.accentSecondary }} className="font-bold">•</span>
                    <span>
                      Admin CMS (In Development): Role-based studio dashboard for staff to publish new workshops and artwork without code changes.
                    </span>
                  </li>
                </ul>

                <div className="pt-2 flex flex-wrap gap-2">
                  {['React', 'Tailwind CSS', 'Node.js & Express', 'MySQL / MongoDB', 'Admin RBAC', 'Nginx'].map(
                    (tag) => (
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
                    )
                  )}
                </div>
              </div>

              <div className="lg:col-span-7">
                <ArtSchoolPortalPreview theme={theme} soundEnabled={soundEnabled} />
              </div>
            </div>
          </motion.div>

          {/* PROJECT 03: OFFLINE-FIRST FIELD PLATFORM */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={GENTLE_SPRING}
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            className="rounded-3xl border ring-1 ring-black/5 p-6 sm:p-10 shadow-xs transition-colors duration-700"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    style={{
                      backgroundColor: theme.accentTertiarySoft,
                      color: theme.accentTertiary
                    }}
                    className="px-3 py-1 rounded-full text-xs font-bold"
                  >
                    Project 03 • 3-Person Team Mobile App
                  </span>
                  <span
                    style={{
                      backgroundColor: theme.bgSecondary,
                      color: theme.textMuted
                    }}
                    className="px-3 py-1 rounded-full font-mono text-[11px] font-medium"
                  >
                    Planning &amp; Architecture
                  </span>
                </div>

                <h3 className="text-2xl font-bold leading-snug">
                  Offline-First Field Platform
                </h3>

                <div
                  style={{
                    backgroundColor: theme.accentPrimarySoft,
                    color: theme.accentPrimary
                  }}
                  className="inline-block px-3 py-1 rounded-xl text-xs font-semibold"
                >
                  My Role: Local-to-Server Sync Engine &amp; DevOps Operations
                </div>

                <p style={{ color: theme.textMuted }} className="text-sm leading-relaxed">
                  A collaborative 3-member React Native mobile platform designed for field teams operating in low- or zero-connectivity regions. I am responsible for architecting the{' '}
                  <strong style={{ color: theme.textPrimary }}>Local-to-Server Sync Engine</strong> and managing the{' '}
                  <strong style={{ color: theme.textPrimary }}>DevOps &amp; CI/CD infrastructure</strong>.
                </p>

                <ul style={{ color: theme.textMuted }} className="space-y-2 text-xs sm:text-sm pt-1">
                  <li className="flex items-start gap-2">
                    <span style={{ color: theme.accentTertiary }} className="font-bold">•</span>
                    <span>
                      Sync Engine Architecture: Local SQLite outbox queue, optimistic UI mutations, delta batching, and deterministic conflict resolution with retry backoff.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span style={{ color: theme.accentTertiary }} className="font-bold">•</span>
                    <span>
                      DevOps Ownership: Dockerized Fastify/Node sync APIs, GitHub Actions CI pipelines, and staging environment observability.
                    </span>
                  </li>
                </ul>

                <div className="pt-2 flex flex-wrap gap-2">
                  {[
                    'React Native',
                    'TypeScript',
                    'SQLite Outbox',
                    'Delta Sync Engine',
                    'Docker',
                    'GitHub Actions CI/CD',
                    'Fastify / Node.js'
                  ].map((tag) => (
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
              </div>

              <div className="lg:col-span-7">
                <SereneSyncSandbox theme={theme} soundEnabled={soundEnabled} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          BENTO GARDEN OF TOOLS (DEVOPS PIPELINE + SKILL MATRIX)
      ===================================================================== */}
      <section
        id="skills"
        style={{ backgroundColor: theme.bgSecondary, borderColor: theme.border }}
        className="relative z-20 py-20 border-t transition-colors duration-700"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span
                style={{ color: theme.accentPrimary }}
                className="text-xs font-semibold uppercase tracking-wider"
              >
                Bento Garden of Tools
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Skills, Pipelines &amp; Technologies
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div
              style={{ backgroundColor: theme.surface, borderColor: theme.border }}
              className="p-1.5 rounded-full border ring-1 ring-black/5 inline-flex flex-wrap gap-1 self-start"
            >
              {[
                { id: 'all', label: 'All Tools (18)' },
                { id: 'devops', label: 'DevOps & Cloud' },
                { id: 'aiml', label: 'AI / ML & Vision' },
                { id: 'fullstack', label: 'Web & Offline Mobile' }
              ].map((tab) => {
                const active = skillFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setSkillFilter(tab.id);
                      playSereneChime(soundEnabled, 'spark');
                    }}
                    style={{
                      backgroundColor: active ? theme.accentPrimary : 'transparent',
                      color: active ? (theme.isDark ? '#141E1B' : '#FFFFFF') : theme.textPrimary
                    }}
                    className="px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer"
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Serene DevOps & MLOps Pipeline Overview Banner */}
          <div
            style={{ backgroundColor: theme.surface, borderColor: theme.border }}
            className="rounded-3xl border ring-1 ring-black/5 p-6 shadow-2xs transition-colors duration-700"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2 text-xs font-bold">
                <Terminal className="w-4 h-4" style={{ color: theme.accentPrimary }} />
                <span>End-to-End Delivery &amp; Sync Flow I Practice</span>
              </div>
              <span
                style={{
                  backgroundColor: theme.accentPrimarySoft,
                  color: theme.accentPrimary
                }}
                className="px-3 py-1 rounded-full font-mono text-[11px] font-semibold"
              >
                status: healthy &amp; reproducible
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
                  className="p-4 rounded-2xl border space-y-1"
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

          {/* Bento Grid of Skills */}
          <motion.div
            layout
            transition={SMOOTH_SPRING}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {visibleSkills.map((skill) => {
                const badgeColors =
                  skill.category === 'devops'
                    ? { bg: theme.accentPrimarySoft, fg: theme.accentPrimary }
                    : skill.category === 'aiml'
                    ? { bg: theme.accentSecondarySoft, fg: theme.accentSecondary }
                    : { bg: theme.accentTertiarySoft, fg: theme.accentTertiary };

                return (
                  <motion.div
                    layout
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -3 }}
                    transition={SMOOTH_SPRING}
                    style={{
                      backgroundColor: theme.surface,
                      borderColor: theme.border
                    }}
                    className="p-5 rounded-3xl border ring-1 ring-black/5 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-bold text-sm">{skill.name}</h3>
                        <span
                          style={{ backgroundColor: badgeColors.bg, color: badgeColors.fg }}
                          className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold shrink-0"
                        >
                          {skill.tag}
                        </span>
                      </div>
                      <p style={{ color: theme.textMuted }} className="text-xs leading-relaxed">
                        {skill.note}
                      </p>
                    </div>

                    <div
                      style={{ borderColor: theme.border }}
                      className="pt-2.5 border-t flex items-center justify-between text-[11px]"
                    >
                      <span
                        className="flex items-center gap-1.5 font-medium"
                        style={{ color: badgeColors.fg }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: badgeColors.fg }}
                        />
                        {skill.status}
                      </span>
                      <span style={{ color: theme.textMuted }} className="font-mono text-[10px]">
                        active
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          CALM, STRESS-FREE CONTACT SECTION
      ===================================================================== */}
      <section id="contact" className="relative z-20 py-24 max-w-6xl mx-auto px-4 sm:px-8">
        <div
          style={{ backgroundColor: theme.surface, borderColor: theme.border }}
          className="rounded-3xl border ring-1 ring-black/5 p-8 sm:p-12 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-10 items-center transition-colors duration-700"
        >
          {/* Left Warm Callout */}
          <div className="lg:col-span-6 space-y-5">
            <span
              style={{
                backgroundColor: theme.accentSecondarySoft,
                color: theme.accentSecondary
              }}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold inline-block"
            >
              Open to DevOps Roles &amp; Collaborations
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              Let&apos;s build something thoughtful &amp; reliable together.
            </h2>

            <p style={{ color: theme.textMuted }} className="text-sm sm:text-base leading-relaxed">
              Whether you&apos;re looking for a DevOps engineering intern, want to discuss offline-first synchronization architectures, or share ideas on medical computer vision, I&apos;d love to hear from you.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                style={{
                  backgroundColor: theme.bgPrimary,
                  borderColor: theme.border,
                  color: theme.textPrimary
                }}
                className="px-4 py-3 rounded-2xl border text-xs sm:text-sm font-semibold flex items-center gap-2.5 hover:shadow-xs transition cursor-pointer"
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
                  Copied to clipboard!
                </span>
              )}
            </div>
          </div>

          {/* Right Stress-Free Form */}
          <div className="lg:col-span-6">
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold block mb-1.5">Your Name</label>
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
                    className="w-full px-4 py-3 rounded-2xl border text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold block mb-1.5">Your Email</label>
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
                    className="w-full px-4 py-3 rounded-2xl border text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold block mb-1.5">Conversation Topic</label>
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
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label className="text-xs font-semibold">Message</label>
                  <div className="flex flex-wrap items-center gap-1">
                    <span style={{ color: theme.textMuted }} className="text-[10px] mr-1">
                      Quick Starter:
                    </span>
                    {[
                      { id: 'devops', label: 'DevOps Role' },
                      { id: 'sync', label: 'Sync Engine' },
                      { id: 'aiml', label: 'Vision AI' }
                    ].map((tpl) => (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => handleQuickTemplateNote(tpl.id)}
                        style={{
                          backgroundColor: theme.accentPrimarySoft,
                          color: theme.accentPrimary
                        }}
                        className="px-2 py-0.5 rounded-lg text-[10px] font-semibold hover:opacity-90 transition cursor-pointer"
                      >
                        {tpl.label}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  rows={4}
                  required
                  placeholder="Hi Reetik, I'd love to chat about a DevOps opportunity or your Offline-First Sync Engine..."
                  value={contactState.message}
                  onChange={(e) => setContactState({ ...contactState, message: e.target.value })}
                  style={{
                    backgroundColor: theme.bgPrimary,
                    borderColor: theme.border,
                    color: theme.textPrimary
                  }}
                  className="w-full px-4 py-3 rounded-2xl border text-sm focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  style={{
                    backgroundColor: theme.accentPrimary,
                    color: theme.isDark ? '#141E1B' : '#FFFFFF'
                  }}
                  className="px-6 py-3.5 rounded-full font-semibold text-sm shadow-xs hover:opacity-95 transition cursor-pointer"
                >
                  Send Warm Note
                </button>

                {messageSent && (
                  <motion.span
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ color: theme.accentPrimary }}
                    className="text-xs font-semibold flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Thank you! Your message has been received.
                  </motion.span>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SERENE FOOTER WITH INTERACTIVE KINDNESS BADGE
      ===================================================================== */}
      <footer
        style={{ backgroundColor: theme.bgSecondary, borderColor: theme.border }}
        className="relative z-20 border-t py-10 transition-colors duration-700"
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
              Reetik Sil • DevOps Engineering &amp; AI/ML Explorer • Tezpur University
            </span>
          </div>

          <button
            type="button"
            onClick={handleCycleKindness}
            style={{
              backgroundColor: theme.surface,
              borderColor: theme.border,
              color: theme.textMuted
            }}
            className="px-3.5 py-1.5 rounded-full border text-xs flex items-center gap-2 hover:shadow-2xs transition cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5" style={{ color: theme.accentSecondary }} />
            <span>{KINDNESS_NOTES[kindnessIndex]}</span>
          </button>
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
                  <div
                    style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                    className="p-3.5 rounded-2xl border"
                  >
                    <strong>1. Skin Lesion Segmentation &amp; Cancer Classification (Minor Project):</strong>{' '}
                    <span style={{ color: theme.textMuted }}>
                      U-Net lesion boundary segmentation &amp; multi-class CNN classification on dermoscopic datasets.
                    </span>
                  </div>
                  <div
                    style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                    className="p-3.5 rounded-2xl border"
                  >
                    <strong>2. Krishnapriya Artistry — Art &amp; Craft School Website &amp; Admin Portal:</strong>{' '}
                    <span style={{ color: theme.textMuted }}>
                      Public showcase portal (95% ready) paired with a role-based Admin Studio CMS.
                    </span>
                  </div>
                  <div
                    style={{ backgroundColor: theme.bgPrimary, borderColor: theme.border }}
                    className="p-3.5 rounded-2xl border"
                  >
                    <strong>3. Offline-First Field Platform (3-Person Team App):</strong>{' '}
                    <span style={{ color: theme.textMuted }}>
                      Leading the Local-to-Server Sync Engine (SQLite outbox, delta sync) and DevOps CI/CD pipelines.
                    </span>
                  </div>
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