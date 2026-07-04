import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MOVE_KEYFRAMES } from './KeyframesData';
import { Keyframe, Joint, SkeletonPose, BallState } from '../types';
import * as SoundEffects from './AudioEngine';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Eye, EyeOff, Sparkles, Footprints, Target, Award, Save, Trash2, X, User, Palette, Film, Star } from 'lucide-react';

type MoveType = 'bicycle' | 'chip' | 'header' | 'volley' | 'scorpion' | 'rabona';
const MOVE_LABELS: Record<MoveType, string> = {
  bicycle: 'Bicycle Kick',
  chip: 'Chipping Keeper',
  header: 'Diving Header',
  volley: 'Power Volley',
  scorpion: 'Scorpion Kick',
  rabona: 'Rabona Strike',
};

const GOAL_PALETTES: Record<MoveType, string[]> = {
  bicycle: ['#ec4899', '#a855f7', '#fbbf24', '#f43f5e', '#6366f1', '#e0f2fe'], // Cosmic Celebration: pinks, purples, golds
  chip: ['#f59e0b', '#fbbf24', '#f97316', '#fffbeb', '#d97706', '#fef08a'],     // Sunset Gold: warm golds, sunset oranges
  header: ['#ef4444', '#dc2626', '#f97316', '#f43f5e', '#ffffff', '#fee2e2'],   // Athletic Crimson: scarlet reds, whites
  volley: ['#06b6d4', '#3b82f6', '#10b981', '#84cc16', '#cbd5e1', '#67e8f9'],   // Electric Storm: vibrant cyans, neon blues, greens
  scorpion: ['#10b981', '#059669', '#8b5cf6', '#7c3aed', '#fbbf24', '#a7f3d0'], // Exotic Venom: emerald greens, bright purples
  rabona: ['#2563eb', '#ef4444', '#0d9488', '#eab308', '#06b6d4', '#bfdbfe'],   // Royal Festival: royal blue, crimson red, teal, gold
};

const MAX_TIME = 15.0; // Extended timeline for 15s sequence including 12s multi-angle slow-mo replays

interface Confetti {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  rotation: number;
  rotationSpeed: number;
  alpha: number;
  shape: 'square' | 'circle' | 'star' | 'triangle' | 'ribbon';
}

interface KitPalette {
  name: string;
  primary: string;
  shadow: string;
  highlight: string;
  accent: string;
}

const KIT_PALETTES: Record<string, KitPalette> = {
  blue: {
    name: 'Electric Blue',
    primary: '#2563eb',
    shadow: '#0e42bc',
    highlight: '#60a5fa',
    accent: '#93c5fd'
  },
  red: {
    name: 'Scarlet Red',
    primary: '#ef4444',
    shadow: '#7f1d1d',
    highlight: '#fca5a5',
    accent: '#fee2e2'
  },
  green: {
    name: 'Neon Green',
    primary: '#22c55e',
    shadow: '#14532d',
    highlight: '#86efac',
    accent: '#dcfce7'
  },
  yellow: {
    name: 'Vibrant Yellow',
    primary: '#eab308',
    shadow: '#854d0e',
    highlight: '#fef08a',
    accent: '#fef9c3'
  },
  orange: {
    name: 'Bright Orange',
    primary: '#f97316',
    shadow: '#c2410c',
    highlight: '#fdba74',
    accent: '#ffedd5'
  },
  purple: {
    name: 'Royal Purple',
    primary: '#a855f7',
    shadow: '#6b21a8',
    highlight: '#d8b4fe',
    accent: '#f3e8ff'
  },
  teal: {
    name: 'Ocean Teal',
    primary: '#14b8a6',
    shadow: '#0f766e',
    highlight: '#5eead4',
    accent: '#ccfbf1'
  },
  pink: {
    name: 'Hot Pink',
    primary: '#ec4899',
    shadow: '#9d174d',
    highlight: '#fbcfe8',
    accent: '#fce7f3'
  },
  white: {
    name: 'Classic White',
    primary: '#f1f5f9',
    shadow: '#475569',
    highlight: '#ffffff',
    accent: '#f8fafc'
  },
  black: {
    name: 'Midnight Black',
    primary: '#0f172a',
    shadow: '#020617',
    highlight: '#64748b',
    accent: '#cbd5e1'
  }
};

const SKIN_PALETTES: Record<string, KitPalette> = {
  classic: {
    name: 'Classic Dark',
    primary: '#1e293b',
    shadow: '#0f172a',
    highlight: '#475569',
    accent: '#64748b'
  },
  peach: {
    name: 'Light Peach',
    primary: '#fed7aa',
    shadow: '#c2410c',
    highlight: '#ffedd5',
    accent: '#fff7ed'
  },
  fair: {
    name: 'Fair Pink',
    primary: '#fbcfe8',
    shadow: '#be185d',
    highlight: '#ffffff',
    accent: '#fce7f3'
  },
  tan: {
    name: 'Sunkissed Tan',
    primary: '#f59e0b',
    shadow: '#78350f',
    highlight: '#fef08a',
    accent: '#fefcbf'
  },
  bronze: {
    name: 'Rich Bronze',
    primary: '#b45309',
    shadow: '#451a03',
    highlight: '#f59e0b',
    accent: '#fef3c7'
  },
  dark: {
    name: 'Espresso Dark',
    primary: '#451a03',
    shadow: '#1c1917',
    highlight: '#78350f',
    accent: '#9a3412'
  },
  alien: {
    name: 'Martian Green',
    primary: '#4ade80',
    shadow: '#14532d',
    highlight: '#bbf7d0',
    accent: '#f0fdf4'
  }
};

interface SavedClip {
  id: string;
  title: string;
  nickname: string;
  moveType: MoveType;
  stadiumTheme: 'Day' | 'Night' | 'Training Field';
  playerKit: string;
  goalieKit: string;
  playerSkin?: string;
  goalieSkin?: string;
  scoreCount: number;
  timestamp: string;
}

export default function BicycleKickCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Animation state
  const [time, setTime] = useState<number>(0); // 0.0 to 1.0
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(1.0);
  const [volume, setVolume] = useState<number>(0.5);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showSkeleton] = useState<boolean>(false);
  // Game adjustments
  const [activeMove, setActiveMove] = useState<MoveType>('bicycle');
  const KEYFRAMES = MOVE_KEYFRAMES[activeMove];
  const [stadiumTheme, setStadiumTheme] = useState<'Day' | 'Night' | 'Training Field'>('Day');
  const [scoreCount, setScoreCount] = useState<number>(0);

  // Customizer & Replays state
  const [playerKit, setPlayerKit] = useState<string>('blue');
  const [goalieKit, setGoalieKit] = useState<string>('red');
  const [playerSkin, setPlayerSkin] = useState<string>('peach');
  const [goalieSkin, setGoalieSkin] = useState<string>('tan');
  const [nickname, setNickname] = useState<string>('USER');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [newClipTitle, setNewClipTitle] = useState<string>('');
  const [savedClips, setSavedClips] = useState<SavedClip[]>(() => {
    try {
      const stored = localStorage.getItem('420_fish_bicycle_clips');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const handleSaveClip = (titleText: string) => {
    const title = titleText.trim() || `Amazing Strike ${savedClips.length + 1}`;
    const newClip: SavedClip = {
      id: Date.now().toString(),
      title,
      nickname,
      moveType: activeMove,
      stadiumTheme,
      playerKit,
      goalieKit,
      playerSkin,
      goalieSkin,
      scoreCount,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' ' + new Date().toLocaleDateString([], { month: 'short', day: 'numeric' }),
    };
    const updated = [newClip, ...savedClips];
    setSavedClips(updated);
    try {
      localStorage.setItem('420_fish_bicycle_clips', JSON.stringify(updated));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
  };

  const handleDeleteClip = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const updated = savedClips.filter(c => c.id !== id);
    setSavedClips(updated);
    try {
      localStorage.setItem('420_fish_bicycle_clips', JSON.stringify(updated));
    } catch (e) {
      console.warn('Failed to delete from localStorage:', e);
    }
  };

  const handleLoadClip = (clip: SavedClip) => {
    setNickname(clip.nickname);
    if (clip.moveType) {
      setActiveMove(clip.moveType);
    } else if ((clip as any).ballHeight) {
      // Compatibility fallback
      setActiveMove('bicycle');
    }
    setStadiumTheme(clip.stadiumTheme);
    setPlayerKit(clip.playerKit);
    setGoalieKit(clip.goalieKit);
    if (clip.playerSkin) setPlayerSkin(clip.playerSkin);
    if (clip.goalieSkin) setGoalieSkin(clip.goalieSkin);
    setScoreCount(clip.scoreCount);
    setTime(0);
    setIsPlaying(true);
    setIsModalOpen(false);
  };

  // Sound triggering refs to prevent double play in a loop
  const soundsPlayed = useRef({
    whoosh: false,
    kick: false,
    net: false,
    cheer: false,
    landing: false,
    commentary: false,
  });

  // Confetti state
  const confettis = useRef<Confetti[]>([]);
  
  // Previous requestAnimationFrame timestamp
  const lastTimeRef = useRef<number>(0);

  // Initialize sounds Played ref
  const resetSoundTriggers = () => {
    soundsPlayed.current = {
      whoosh: false,
      kick: false,
      net: false,
      cheer: false,
      landing: false,
    };
  };

  // Trigger confetti explosion
  const spawnConfetti = (x: number, y: number, count: number, angleStart: number, angleRange: number, goalType: MoveType = activeMove) => {
    const colors = GOAL_PALETTES[goalType] || ['#f43f5e', '#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'];
    const shapes: ('square' | 'circle' | 'star' | 'triangle' | 'ribbon')[] = ['square', 'circle', 'star', 'triangle', 'ribbon'];
    for (let i = 0; i < count; i++) {
      const angle = angleStart + Math.random() * angleRange;
      const speed = 4 + Math.random() * 6;
      confettis.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (2 + Math.random() * 3), // lift up
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 5 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2,
        alpha: 1,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
      });
    }
  };

  // Linear Interpolation
  const lerp = (start: number, end: number, amt: number) => {
    return start + (end - start) * amt;
  };

  // Sine Easing for smooth animations
  const easeInOutSine = (x: number): number => {
    return -(Math.cos(Math.PI * x) - 1) / 2;
  };

  // Catmull-Rom spline helper for smooth interpolation
  const catmullRom = (p0: number, p1: number, p2: number, p3: number, u: number): number => {
    return 0.5 * (
      (2 * p1) +
      (-p0 + p2) * u +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u +
      (-p0 + 3 * p1 - 3 * p2 + p3) * u * u * u
    );
  };

  // Get current interpolated skeleton pose and root translation
  const getInterpolatedPose = (rawT: number): { pose: SkeletonPose; root: Joint } => {
    // Clamp t to max keyframe time 1.0 during the extended celebration hold
    const t = Math.min(1.0, rawT);
    // Find keyframe index surrounding t
    let idx = 0;
    for (let i = 0; i < KEYFRAMES.length - 1; i++) {
      if (t >= KEYFRAMES[i].time && t <= KEYFRAMES[i + 1].time) {
        idx = i;
        break;
      }
    }
    if (t >= KEYFRAMES[KEYFRAMES.length - 1].time) {
      idx = KEYFRAMES.length - 2;
    }

    const k0 = KEYFRAMES[Math.max(0, idx - 1)];
    const k1 = KEYFRAMES[idx];
    const k2 = KEYFRAMES[idx + 1];
    const k3 = KEYFRAMES[Math.min(KEYFRAMES.length - 1, idx + 2)];

    const duration = k2.time - k1.time;
    const u = duration === 0 ? 0 : (t - k1.time) / duration;

    const smoothJoint = (j0: Joint, j1: Joint, j2: Joint, j3: Joint): Joint => ({
      x: catmullRom(j0.x, j1.x, j2.x, j3.x, u),
      y: catmullRom(j0.y, j1.y, j2.y, j3.y, u),
    });

    const interpolatedPose: SkeletonPose = {
      head: smoothJoint(k0.pose.head, k1.pose.head, k2.pose.head, k3.pose.head),
      shoulder: smoothJoint(k0.pose.shoulder, k1.pose.shoulder, k2.pose.shoulder, k3.pose.shoulder),
      lElbow: smoothJoint(k0.pose.lElbow, k1.pose.lElbow, k2.pose.lElbow, k3.pose.lElbow),
      lWrist: smoothJoint(k0.pose.lWrist, k1.pose.lWrist, k2.pose.lWrist, k3.pose.lWrist),
      rElbow: smoothJoint(k0.pose.rElbow, k1.pose.rElbow, k2.pose.rElbow, k3.pose.rElbow),
      rWrist: smoothJoint(k0.pose.rWrist, k1.pose.rWrist, k2.pose.rWrist, k3.pose.rWrist),
      lKnee: smoothJoint(k0.pose.lKnee, k1.pose.lKnee, k2.pose.lKnee, k3.pose.lKnee),
      lAnkle: smoothJoint(k0.pose.lAnkle, k1.pose.lAnkle, k2.pose.lAnkle, k3.pose.lAnkle),
      rKnee: smoothJoint(k0.pose.rKnee, k1.pose.rKnee, k2.pose.rKnee, k3.pose.rKnee),
      rAnkle: smoothJoint(k0.pose.rAnkle, k1.pose.rAnkle, k2.pose.rAnkle, k3.pose.rAnkle),
    };

    const interpolatedRoot: Joint = smoothJoint(k0.rootOffset, k1.rootOffset, k2.rootOffset, k3.rootOffset);

    return { pose: interpolatedPose, root: interpolatedRoot };
  };

  // Get goalie's dynamic pose based on ball's timeline
  const getGoaliePose = (t: number): { gx: number; gy: number; pose: SkeletonPose } => {
    // Default goalie base coordinates (standing in front of goal on the goal line)
    const startGx = 135;
    const startGy = 340;
    
    const readyPose: SkeletonPose = {
      head: { x: 0, y: -45 },
      shoulder: { x: 0, y: -25 },
      // ready stance arms wide and bent
      lElbow: { x: -22, y: -22 },
      lWrist: { x: -38, y: -35 },
      rElbow: { x: 22, y: -22 },
      rWrist: { x: 38, y: -35 },
      // knees bent ready to spring
      lKnee: { x: -15, y: 15 },
      lAnkle: { x: -10, y: 35 },
      rKnee: { x: 15, y: 15 },
      rAnkle: { x: 10, y: 35 },
    };

    const crouchPose: SkeletonPose = {
      head: { x: -2, y: -32 },
      shoulder: { x: 0, y: -15 },
      lElbow: { x: -26, y: -10 },
      lWrist: { x: -44, y: -18 },
      rElbow: { x: 24, y: -10 },
      rWrist: { x: 42, y: -18 },
      lKnee: { x: -22, y: 20 },
      lAnkle: { x: -16, y: 38 },
      rKnee: { x: 22, y: 20 },
      rAnkle: { x: 16, y: 38 },
    };

    const divePose: SkeletonPose = {
      head: { x: -40, y: -25 },
      shoulder: { x: -25, y: -15 },
      // Left arm fully extended in the dive direction (towards ball at top left)
      lElbow: { x: -55, y: -25 },
      lWrist: { x: -80, y: -35 },
      rElbow: { x: -10, y: -35 },
      rWrist: { x: -30, y: -45 },
      // Legs trailing behind
      lKnee: { x: 20, y: 5 },
      lAnkle: { x: 45, y: 10 },
      rKnee: { x: 25, y: 15 },
      rAnkle: { x: 50, y: 25 },
    };

    // Dive high pose for goalie when facing header (header headed low, goalie dives high!)
    const diveHighPose: SkeletonPose = {
      head: { x: -35, y: -40 },
      shoulder: { x: -20, y: -25 },
      lElbow: { x: -45, y: -50 },
      lWrist: { x: -75, y: -65 }, // arms pointing high
      rElbow: { x: -5, y: -45 },
      rWrist: { x: -20, y: -60 },
      lKnee: { x: 20, y: 15 },
      lAnkle: { x: 40, y: 30 },
      rKnee: { x: 25, y: 20 },
      rAnkle: { x: 45, y: 35 },
    };

    // Crouch low/flat diving pose for chip (goalie dives forward and flat on belly early)
    const diveLowPose: SkeletonPose = {
      head: { x: -40, y: 10 },
      shoulder: { x: -25, y: 15 },
      lElbow: { x: -50, y: 15 },
      lWrist: { x: -70, y: 20 }, // reaching flat on ground
      rElbow: { x: -15, y: 10 },
      rWrist: { x: -30, y: 15 },
      lKnee: { x: 20, y: 10 },
      lAnkle: { x: 40, y: 15 },
      rKnee: { x: 15, y: 15 },
      rAnkle: { x: 35, y: 20 },
    };

    const fallPose: SkeletonPose = {
      head: { x: -35, y: 0 },
      shoulder: { x: -20, y: 5 },
      lElbow: { x: -35, y: 5 },
      lWrist: { x: -45, y: 10 },
      rElbow: { x: -10, y: -5 },
      rWrist: { x: -15, y: -10 },
      lKnee: { x: 20, y: 5 },
      lAnkle: { x: 35, y: 10 },
      rKnee: { x: 15, y: 10 },
      rAnkle: { x: 30, y: 10 },
    };

    const slumpPose: SkeletonPose = {
      head: { x: -5, y: -25 }, // head tilted down slightly
      shoulder: { x: 0, y: -10 },
      // hands clutching head in disbelief
      lElbow: { x: -20, y: -35 },
      lWrist: { x: -10, y: -42 },
      rElbow: { x: 15, y: -35 },
      rWrist: { x: 8, y: -42 },
      // kneeling knees bent touching floor
      lKnee: { x: -15, y: 15 },
      lAnkle: { x: -25, y: 35 },
      rKnee: { x: 15, y: 15 },
      rAnkle: { x: 5, y: 35 },
    };

    // Helper to interpolate two poses smoothly
    const interpolatePoses = (p1: SkeletonPose, p2: SkeletonPose, ratio: number): SkeletonPose => {
      const result: SkeletonPose = {} as any;
      Object.keys(p1).forEach((key) => {
        const k = key as keyof SkeletonPose;
        result[k] = {
          x: lerp(p1[k].x, p2[k].x, ratio),
          y: lerp(p1[k].y, p2[k].y, ratio),
        };
      });
      return result;
    };

    // 1. Idle/Ready Phase (t: 0.0 -> 0.45)
    if (t < 0.45) {
      // Smoothly damp bobbing to 0 between 0.35 and 0.45 to prevent joint snaps
      const damp = t < 0.35 ? 1.0 : (0.45 - t) / 0.10;
      const bob = Math.sin(t * 32) * 3 * damp;
      const vBob = Math.abs(Math.cos(t * 32)) * 1.5 * damp;
      
      const idlePose: SkeletonPose = {
        ...readyPose,
        head: { x: readyPose.head.x, y: readyPose.head.y + vBob * 0.5 },
        shoulder: { x: readyPose.shoulder.x, y: readyPose.shoulder.y + vBob },
        lWrist: { x: readyPose.lWrist.x + bob * 0.3, y: readyPose.lWrist.y + vBob * 0.5 },
        rWrist: { x: readyPose.rWrist.x + bob * 0.3, y: readyPose.rWrist.y + vBob * 0.5 },
      };

      return {
        gx: startGx + bob,
        gy: startGy + vBob,
        pose: idlePose,
      };
    }

    // 2. Prep/Crouch Phase (t: 0.45 -> 0.52)
    if (t < 0.52) {
      const p = (t - 0.45) / 0.07;
      const easeP = easeInOutSine(p);
      const gx = lerp(startGx, startGx - 8, easeP);
      const gy = lerp(startGy, startGy + 10, easeP); // crouch down lower
      
      return {
        gx,
        gy,
        pose: interpolatePoses(readyPose, crouchPose, easeP),
      };
    }

    // 3. Dive Phase (t: 0.52 -> 0.65)
    if (t < 0.65) {
      const p = (t - 0.52) / 0.13;
      const easeP = easeInOutSine(p);
      
      let gx = lerp(startGx - 8, 70, easeP);
      let gy = lerp(startGy + 10, 240, easeP) - 45 * Math.sin(easeP * Math.PI);
      let targetPose = divePose;

      if (activeMove === 'chip') {
        // Goalie rushes forward slightly and drops/dives low on ground
        gx = lerp(startGx - 8, 175, easeP);
        gy = lerp(startGy + 10, 310, easeP);
        targetPose = diveLowPose;
      } else if (activeMove === 'header') {
        // Goalie dives low to cover the bottom corner shot
        gx = lerp(startGx - 8, 85, easeP);
        gy = lerp(startGy + 10, 275, easeP) - 15 * Math.sin(easeP * Math.PI);
        targetPose = diveLowPose;
      } else if (activeMove === 'volley') {
        // Goalie reacts late (slow dive, not getting there in time)
        const lateP = Math.max(0, (p - 0.3) / 0.7);
        const lateEase = easeInOutSine(lateP);
        gx = lerp(startGx - 8, 90, lateEase);
        gy = lerp(startGy + 10, 270, lateEase) - 30 * Math.sin(lateEase * Math.PI);
      } else if (activeMove === 'scorpion') {
        // Goalie is completely fooled by the outrageous scorpion kick, diving late!
        const lateP = Math.max(0, (p - 0.2) / 0.8);
        const lateEase = easeInOutSine(lateP);
        gx = lerp(startGx - 8, 85, lateEase);
        gy = lerp(startGy + 10, 200, lateEase) - 45 * Math.sin(lateEase * Math.PI);
        targetPose = divePose;
      } else if (activeMove === 'rabona') {
        // Goalie makes a full-stretch athletic dive
        gx = lerp(startGx - 8, 75, easeP);
        gy = lerp(startGy + 10, 210, easeP) - 50 * Math.sin(easeP * Math.PI);
        targetPose = diveHighPose;
      }
      
      return {
        gx,
        gy,
        pose: interpolatePoses(crouchPose, targetPose, easeP),
      };
    }

    // 4. Ground Fall Phase (t: 0.65 -> 0.80)
    if (t < 0.80) {
      const p = (t - 0.65) / 0.15;
      const easeP = easeInOutSine(p);
      
      let gx = lerp(70, 80, easeP);
      let gy = lerp(240, 360, easeP);
      let sourcePose = divePose;

      if (activeMove === 'chip') {
        gx = 175;
        gy = lerp(310, 360, easeP);
        sourcePose = diveLowPose;
      } else if (activeMove === 'header') {
        gx = lerp(85, 90, easeP);
        gy = lerp(275, 360, easeP);
        sourcePose = diveLowPose;
      } else if (activeMove === 'volley') {
        gx = lerp(90, 95, easeP);
        gy = lerp(270, 360, easeP);
      } else if (activeMove === 'scorpion') {
        gx = lerp(85, 90, easeP);
        gy = lerp(200, 360, easeP);
        sourcePose = divePose;
      } else if (activeMove === 'rabona') {
        gx = lerp(75, 80, easeP);
        gy = lerp(210, 360, easeP);
        sourcePose = diveHighPose;
      }
      
      return {
        gx,
        gy,
        pose: interpolatePoses(sourcePose, fallPose, easeP),
      };
    }

    // 5. Recover/Sitting up Phase (t: 0.80 -> 0.88)
    if (t < 0.88) {
      const p = (t - 0.80) / 0.08;
      const easeP = easeInOutSine(p);
      
      let gx = 80;
      let gy = lerp(360, 345, easeP);
      if (activeMove === 'chip') {
        gx = 175;
      } else if (activeMove === 'header') {
        gx = 90;
      } else if (activeMove === 'volley') {
        gx = 95;
      } else if (activeMove === 'scorpion') {
        gx = 90;
      } else if (activeMove === 'rabona') {
        gx = 80;
      }
      
      return {
        gx,
        gy,
        pose: interpolatePoses(fallPose, slumpPose, easeP),
      };
    }

    // 6. Slumped Defeat Phase (t: 0.88 -> 1.0)
    const heave = Math.sin((t - 0.88) * 15) * 1.5; // breathing heavily
    const breathingPose = {
      ...slumpPose,
      head: { x: slumpPose.head.x, y: slumpPose.head.y + heave * 0.3 },
      shoulder: { x: slumpPose.shoulder.x, y: slumpPose.shoulder.y + heave * 0.8 },
    };

    let finalGx = 80;
    if (activeMove === 'chip') {
      finalGx = 175;
    } else if (activeMove === 'header') {
      finalGx = 85;
    } else if (activeMove === 'volley') {
      finalGx = 95;
    } else if (activeMove === 'scorpion') {
      finalGx = 90;
    } else if (activeMove === 'rabona') {
      finalGx = 80;
    }

    return {
      gx: finalGx,
      gy: 345,
      pose: breathingPose,
    };
  };

  // Calculate ball state at time t
  const getBallState = (t: number): BallState => {
    // Base parameters
    let startX = 750;
    let startY = 220;
    
    let goalX = 35;
    let goalY = 195;

    let endX = 22;
    let endY = 365;

    let strikeX = 503;
    let strikeY = 50;

    let incomingArcHeight = 320;
    let shootArcHeight = 0; // standard straight/slightly parabolic shot

    if (activeMove === 'chip') {
      // In a chip, the ball is passed from the wing low
      startX = 750;
      startY = 300;
      strikeX = 490;
      strikeY = 320;
      goalX = 35;
      goalY = 200;
      incomingArcHeight = 80; // very low incoming pass
      shootArcHeight = -240; // high lofted chip (subtracted to go UP)
    } else if (activeMove === 'header') {
      startX = 750;
      startY = 150;
      strikeX = 350;
      strikeY = 235;
      goalX = 35;
      goalY = 230; // headed down into the corner
      incomingArcHeight = 220;
      shootArcHeight = 30; // slightly downward bouncing path
    } else if (activeMove === 'volley') {
      startX = 750;
      startY = 200;
      strikeX = 490;
      strikeY = 240;
      goalX = 35;
      goalY = 165; // rocketed into top corner
      incomingArcHeight = 180;
    } else if (activeMove === 'scorpion') {
      startX = 750;
      startY = 200;
      strikeX = 420;
      strikeY = 180;
      goalX = 35;
      goalY = 160; // loops high over the keeper
      incomingArcHeight = 180;
      shootArcHeight = -80; // beautiful floating loop overhead
    } else if (activeMove === 'rabona') {
      startX = 750;
      startY = 300;
      strikeX = 530;
      strikeY = 320;
      goalX = 35;
      goalY = 170; // curved rabona strike to upper corner
      incomingArcHeight = 120;
      shootArcHeight = -100; // curved rabona flight path
    }

    // Define ball phases matching the sequence
    if (t < 0.52) {
      // 1. The Cross incoming
      const p = t / 0.52; // 0 to 1
      const x = lerp(startX, strikeX, p);
      
      // Parabolic arc for ball
      const y = lerp(startY, strikeY, p) - incomingArcHeight * p * (1 - p);
      
      return {
        x,
        y,
        rotation: t * 12 * Math.PI,
        visible: true,
        scale: 1,
      };
    } else if (t < 0.65) {
      // 2. Struck shot to goal
      const p = (t - 0.52) / (0.65 - 0.52); // 0 to 1
      let x = lerp(strikeX, goalX, p);
      let y = lerp(strikeY, goalY, p);
      
      if (activeMove === 'chip' || activeMove === 'scorpion' || activeMove === 'rabona') {
        y += shootArcHeight * Math.sin(p * Math.PI); // custom high arc / loop
      } else if (activeMove === 'header') {
        y += shootArcHeight * p * (1 - p);
      }
      
      return {
        x,
        y,
        rotation: 0.52 * 12 * Math.PI + p * 20 * Math.PI,
        visible: true,
        scale: 1,
      };
    } else if (t < 0.85) {
      // 3. Settling in net
      const p = (t - 0.65) / (0.85 - 0.65); // 0 to 1
      const x = lerp(goalX, endX, p);
      
      // Slide down net with minor bounce
      const bounce = 15 * Math.sin(p * Math.PI) * (1 - p);
      const y = lerp(goalY, endY, p) - bounce;
      
      return {
        x,
        y,
        rotation: (0.52 * 12 * Math.PI + 20 * Math.PI) + p * 4 * Math.PI,
        visible: true,
        scale: 1,
      };
    } else {
      // 4. Settled on ground
      return {
        x: endX,
        y: endY,
        rotation: 0,
        visible: true,
        scale: 1,
      };
    }
  };

  // Run core animation loop (clock driver)
  useEffect(() => {
    if (!isPlaying) return;

    let animId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - lastTime;
      lastTime = now;

      setTime((prev) => {
        let next = prev + (elapsed / 1000) * speed; // 1.0 animation time second = 1.0 real second at standard speed
        if (next >= MAX_TIME) {
          next = 0.0;
          resetSoundTriggers();
        }
        return next;
      });

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isPlaying, speed]);

  // Redraw the canvas on every state render to ensure frames are perfectly up to date
  useEffect(() => {
    renderFrame();
  });

  // Handle manual steps jump
  const jumpToTime = (targetTime: number) => {
    // Reset sound triggers when user manually scrubs or clicks a step
    resetSoundTriggers();
    // Mark as played any sounds BEFORE this target time so they don't play immediately
    const currentVol = isMuted ? 0 : volume;
    
    const targetIsReplay = targetTime >= 3.0;
    const targetTimeToUse = targetIsReplay
      ? (0.45 + ((targetTime - 3.0) / (MAX_TIME - 3.0)) * 0.40)
      : (targetTime / 3.0);

    soundsPlayed.current.whoosh = targetTimeToUse >= 0.30;
    soundsPlayed.current.kick = targetTimeToUse >= 0.52;
    soundsPlayed.current.net = targetTimeToUse >= 0.65;
    soundsPlayed.current.cheer = targetTimeToUse >= 0.66;
    soundsPlayed.current.landing = targetTimeToUse >= 0.78;

    setTime(targetTime);
    setIsPlaying(false);
  };

  // Handle audio triggering and confetti spawning on key moments
  useEffect(() => {
    const isReplay = time >= 3.0;
    const timeToUse = isReplay 
      ? (0.45 + ((time - 3.0) / (MAX_TIME - 3.0)) * 0.40) 
      : (time / 3.0);

    // Audio triggers (only fired during live phase to prevent duplicate plays during replays)
    const currentVol = isMuted ? 0 : volume;

    if (!isReplay) {
      if (timeToUse >= 0.30 && !soundsPlayed.current.whoosh) {
        SoundEffects.playWhoosh(currentVol);
        soundsPlayed.current.whoosh = true;
      }
      if (timeToUse >= 0.52 && !soundsPlayed.current.kick) {
        SoundEffects.playKick(currentVol);
        // Kick impact sparks
        const ball = getBallState(timeToUse);
        spawnConfetti(ball.x, ball.y, 15, Math.PI, Math.PI * 0.5);
        soundsPlayed.current.kick = true;
      }
      if (timeToUse >= 0.65 && !soundsPlayed.current.net) {
        SoundEffects.playNet(currentVol);
        setScoreCount((prev) => prev + 1);
        // Net goal confetti explosion!
        spawnConfetti(55, 195, 45, Math.PI * 1.8, Math.PI * 0.4);
        
        // Dynamic bottom-crowd upward confetti fountains!
        for (let bx = 100; bx <= 700; bx += 100) {
          spawnConfetti(bx, 440, 10, -Math.PI * 0.5, Math.PI * 0.25);
        }

        // Spectacular background stands confetti bursts! (Fires from the crowd seating areas)
        for (let cx = 80; cx <= 720; cx += 120) {
          const cy = 250 + Math.random() * 80;
          spawnConfetti(cx, cy, 12, -Math.PI * 0.5, Math.PI * 0.35);
        }
        soundsPlayed.current.net = true;
      }
      if (timeToUse >= 0.66 && !soundsPlayed.current.cheer) {
        SoundEffects.playCheer(currentVol);
        soundsPlayed.current.cheer = true;
      }
      if (timeToUse >= 0.78 && !soundsPlayed.current.landing) {
        SoundEffects.playLanding(currentVol);
        soundsPlayed.current.landing = true;
      }
    }
  }, [time, isMuted, volume, activeMove]);

  // Core drawing method
  const renderFrame = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high DPI displays
    const dpr = window.devicePixelRatio || 1;
    const width = 800;
    const height = 450;

    // Is replay mode active? (Replay starts automatically after the main goal at t=3.0)
    const isReplay = time >= 3.0;
    // Map replay time to slow-motion cycle across the 15-second timeline:
    // - 0.0s to 3.0s is the live action (timeToUse runs from 0.0 to 1.0)
    // - 3.0s to 9.0s is Replay 1 (CAM 2): side-profile tracking (timeToUse runs 0.45 to 0.85)
    // - 9.0s to 15.0s is Replay 2 (CAM 3): low-angle behind goal (timeToUse runs 0.45 to 0.85)
    let timeToUse = 0;
    if (isReplay) {
      if (time < 9.0) {
        const progress = (time - 3.0) / 6.0;
        timeToUse = 0.45 + progress * 0.40;
      } else {
        const progress = (time - 9.0) / 6.0;
        timeToUse = 0.45 + progress * 0.40;
      }
    } else {
      timeToUse = time / 3.0;
    }

    // Pre-calculate stickman positions for camera tracking, lighting, and spotlight focus
    const { pose, root } = getInterpolatedPose(timeToUse);
    const basePlayerX = 550;
    const basePlayerY = 300;
    const playerX = basePlayerX + root.x;
    const playerY = basePlayerY + root.y;

    const playerPalette = KIT_PALETTES[playerKit] || KIT_PALETTES.blue;
    const goaliePalette = KIT_PALETTES[goalieKit] || KIT_PALETTES.red;
    const playerSkinPalette = SKIN_PALETTES[playerSkin] || SKIN_PALETTES.peach;
    const goalieSkinPalette = SKIN_PALETTES[goalieSkin] || SKIN_PALETTES.tan;

    // Calculate dramatic dual screen shake offsets triggered at contact (timeToUse >= 0.52) and net impact (timeToUse >= 0.65)
    let shakeX = 0;
    let shakeY = 0;
    const shakeTime = timeToUse;
    if (shakeTime >= 0.52 && shakeTime < 0.59) {
      const shakeProgress = (shakeTime - 0.52) / (0.59 - 0.52);
      const shakeAmplitude = isReplay ? 6.5 : 15.0; // Strong physical kick impact
      const shakeFreq = isReplay ? 90 : 180;
      shakeX = Math.sin(shakeTime * shakeFreq) * shakeAmplitude * Math.exp(-shakeProgress * 3.5);
      shakeY = Math.cos(shakeTime * (shakeFreq - 20)) * shakeAmplitude * Math.exp(-shakeProgress * 3.5);
    } else if (shakeTime >= 0.65 && shakeTime < 0.73) {
      const shakeProgress = (shakeTime - 0.65) / (0.73 - 0.65);
      const shakeAmplitude = isReplay ? 8.5 : 20.0; // Even stronger net impact/goal blast!
      const shakeFreq = isReplay ? 100 : 200;
      shakeX = Math.sin(shakeTime * shakeFreq) * shakeAmplitude * Math.exp(-shakeProgress * 3.0);
      shakeY = Math.cos(shakeTime * (shakeFreq - 15)) * shakeAmplitude * Math.exp(-shakeProgress * 3.0);
    }

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      ctx.scale(dpr, dpr);
    } else {
      ctx.clearRect(0, 0, width, height);
    }

    ctx.save();

    // Smooth camera zoom centered on the stickman's apex (peaking around time = 0.62)
    // We use a Gaussian bell curve to calculate a smooth magnification factor that peaks at 1.25x
    const zoomProgress = Math.exp(-Math.pow((timeToUse - 0.62) / 0.14, 2)); // 0 to 1
    
    let cameraZoom = 1.0 + 0.25 * zoomProgress;
    if (isReplay) {
      cameraZoom = time < 9.0 ? 1.60 : 1.42; // CAM 2 close up or CAM 3 goal line zoom
    }

    // Smooth camera target focal point centered at player's dynamic hip position
    let focalX = playerX;
    let focalY = playerY;

    if (isReplay) {
      if (time < 9.0) {
        // CAM 2 side profile tracking (follows the path between player and ball)
        const ballStateVal = getBallState(timeToUse);
        focalX = lerp(playerX, ballStateVal.x, 0.42);
        focalY = lerp(playerY, ballStateVal.y - 10, 0.3);
      } else {
        // CAM 3 low angle behind-the-goal line focuses close to goal center to highlight keeper's dive and netting
        focalX = 110;
        focalY = 220;
      }
    }

    // Apply zoom transformation around the focal point
    ctx.translate(focalX, focalY);
    ctx.scale(cameraZoom, cameraZoom);
    ctx.translate(-focalX, -focalY);

    if (shakeX !== 0 || shakeY !== 0) {
      ctx.translate(shakeX, shakeY);
    }

    // 1. Draw modern studio background gradient (with bleed margin for screen shake)
    const skyGrad = ctx.createLinearGradient(0, -20, 0, 380);
    if (stadiumTheme === 'Day') {
      skyGrad.addColorStop(0, '#7dd3fc'); // bright sky blue (sky-300)
      skyGrad.addColorStop(1, '#f0f9ff'); // very soft horizon blue (sky-50)
    } else if (stadiumTheme === 'Training Field') {
      skyGrad.addColorStop(0, '#fdba74'); // sunset orange-peach
      skyGrad.addColorStop(0.5, '#f43f5e'); // sunset rose-pink
      skyGrad.addColorStop(1, '#312e81'); // deep twilight purple-blue near horizon
    } else {
      // Night (default)
      skyGrad.addColorStop(0, '#020617'); // deep slate/navy (slate-950)
      skyGrad.addColorStop(1, '#0f172a'); // midnight slate near ground (slate-900)
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(-20, -20, width + 40, 380 + 20);

    // Draw training target rings on the wall if Training Field is active
    if (stadiumTheme === 'Training Field') {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.setLineDash([4, 6]);
      ctx.lineWidth = 1.5;
      
      // Target 1: centered around high goal corner
      ctx.beginPath();
      ctx.arc(50, 195, 45, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(50, 195, 80, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(50, 195, 120, 0, Math.PI * 2);
      ctx.stroke();

      // Draw a target crosshair label
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.font = 'bold 9px monospace';
      ctx.fillText('TARGET ZONE A', 100, 140);
      ctx.restore();
    }

    // Draw glowing sun if Day is active
    if (stadiumTheme === 'Day') {
      ctx.save();
      const sunGrad = ctx.createRadialGradient(680, 70, 5, 680, 70, 70);
      sunGrad.addColorStop(0, '#ffffff');
      sunGrad.addColorStop(0.2, '#fef08a'); // soft yellow halo
      sunGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(680, 70, 70, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Subtle stadium floodlights in upper corners (only active for Night & Training Field)
    const drawStadiumLight = (cx: number, cy: number) => {
      ctx.save();
      const intensity = stadiumTheme === 'Day' ? 0.05 : stadiumTheme === 'Training Field' ? 0.25 : 0.45;
      const lightGrad = ctx.createRadialGradient(cx, cy, 5, cx, cy, 140);
      lightGrad.addColorStop(0, `rgba(255, 255, 255, ${intensity})`);
      lightGrad.addColorStop(0.3, `rgba(239, 246, 255, ${intensity * 0.3})`);
      lightGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = lightGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 140, 0, Math.PI * 2);
      ctx.fill();

      // Small physical light source bars
      ctx.fillStyle = stadiumTheme === 'Day' ? 'rgba(203, 213, 225, 0.4)' : '#cbd5e1';
      ctx.fillRect(cx - 15, cy - 3, 30, 6);
      ctx.fillStyle = '#ffffff';
      for (let i = -10; i <= 10; i += 5) {
        ctx.beginPath();
        ctx.arc(cx + i, cy, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    drawStadiumLight(150, 40);
    drawStadiumLight(650, 40);

    // 1b. Draw Stadium Stands and Crowds of Fans (only for Day and Night) or rustic trees/hills (for Training Field)
    if (stadiumTheme === 'Day' || stadiumTheme === 'Night') {
      ctx.save();
      // Draw grandstand structures in the background (above the turf horizon y = 380)
      // Tier 1 background shadow
      ctx.fillStyle = stadiumTheme === 'Day' ? '#cbd5e1' : '#111827';
      ctx.beginPath();
      ctx.moveTo(-20, 220);
      ctx.lineTo(width + 20, 210);
      ctx.lineTo(width + 20, 380);
      ctx.lineTo(-20, 380);
      ctx.closePath();
      ctx.fill();

      // Tier 2 background shadow (closer seating tier)
      ctx.fillStyle = stadiumTheme === 'Day' ? '#94a3b8' : '#030712';
      ctx.beginPath();
      ctx.moveTo(-20, 270);
      ctx.lineTo(width + 20, 260);
      ctx.lineTo(width + 20, 380);
      ctx.lineTo(-20, 380);
      ctx.closePath();
      ctx.fill();

      // Draw rows of crowd (fans)
      // We can iterate rows from back (y = 230) to front (y = 368)
      const numRows = 7;
      const startCrowdY = 230;
      const endCrowdY = 368;
      
      for (let r = 0; r < numRows; r++) {
        const rowY = startCrowdY + (r * (endCrowdY - startCrowdY)) / numRows;
        // Slanted seating line
        const leftY = rowY - 8;
        const rightY = rowY;
        
        // Draw concrete seating structure line
        ctx.strokeStyle = stadiumTheme === 'Day' ? '#64748b' : '#374151';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(-20, leftY);
        ctx.lineTo(width + 20, rightY);
        ctx.stroke();

        // Draw individual colorful fans in this row
        const density = 32; // number of fans in a row
        for (let f = 0; f < density; f++) {
          const tFan = f / (density - 1);
          const fx = lerp(-10, width + 10, tFan);
          const fy = lerp(leftY, rightY, tFan) - 4; // offset above the seat line

          // Seeded random colors for fans so they are stable
          const colorHash = Math.abs(Math.sin(r * 15.34 + f * 53.77) * 1000) % 1;
          let fanColor = '#ef4444'; // Red
          if (colorHash < 0.22) fanColor = '#3b82f6'; // Blue
          else if (colorHash < 0.44) fanColor = '#eab308'; // Yellow
          else if (colorHash < 0.62) fanColor = '#10b981'; // Green
          else if (colorHash < 0.78) fanColor = '#ec4899'; // Pink
          else if (colorHash < 0.90) fanColor = '#a855f7'; // Purple
          else fanColor = '#f3f4f6'; // Light grey/white shirt

          // Enhance: Change colors on goal celebration to match the type of goal scored!
          const isGoalScored = timeToUse >= 0.65;
          if (isGoalScored) {
            const goalPalette = GOAL_PALETTES[activeMove] || ['#ef4444', '#3b82f6', '#fbbf24'];
            if (colorHash > 0.45) {
              fanColor = goalPalette[Math.floor(colorHash * goalPalette.length) % goalPalette.length];
            }
          }

          ctx.save();
          if (stadiumTheme === 'Night') {
            // Give them a slight glowing stadium light effect
            ctx.shadowColor = fanColor;
            ctx.shadowBlur = 1.5;
            ctx.fillStyle = fanColor;
            ctx.globalAlpha = 0.55 + Math.sin(time * 3 + f * 0.5) * 0.2; // wave/bob motion of cheering fans!
          } else {
            ctx.fillStyle = fanColor;
            ctx.globalAlpha = 0.9;
          }

          // Cheering/clapping fans slightly bobbing up and down (jump higher/faster on goal!)
          const bobAmplitude = isGoalScored ? 5.5 : 2.2;
          const bobSpeed = isGoalScored ? 20 : 10;
          const bob = Math.sin((time * bobSpeed) + (f * 1.8) + r) * bobAmplitude;
          
          // Draw head of fan
          ctx.beginPath();
          ctx.arc(fx, fy + bob, 2.5, 0, Math.PI * 2);
          ctx.fill();

          // Draw torso/arms raised
          ctx.fillStyle = fanColor;
          ctx.beginPath();
          ctx.ellipse(fx, fy + 4.5 + bob, 3.2, 2.0, 0, 0, Math.PI * 2);
          ctx.fill();

          // Occasionally draw raised cheering hands!
          if (colorHash > 0.6) {
            ctx.strokeStyle = fanColor;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(fx - 2, fy + bob);
            ctx.lineTo(fx - 4, fy - 3.5 + bob);
            ctx.moveTo(fx + 2, fy + bob);
            ctx.lineTo(fx + 4, fy - 3.5 + bob);
            ctx.stroke();
          }

          ctx.restore();
        }
      }

      // Add stadium camera flashes at Night
      if (stadiumTheme === 'Night') {
        ctx.save();
        const numFlashes = 6;
        for (let i = 0; i < numFlashes; i++) {
          // Semi-random deterministic position based on flash index and current time ticks
          const flashSeed = Math.abs(Math.sin(i * 123.45 + Math.floor(Date.now() / 150) * 87.65)) % 1;
          if (flashSeed < 0.35) {
            const fx = Math.abs(Math.sin(i * 59.2 + 12.5)) * width;
            const fy = startCrowdY + Math.abs(Math.cos(i * 73.1 + 8.1)) * (endCrowdY - startCrowdY - 10);
            
            // Draw a bright white flash starburst
            const flashGrad = ctx.createRadialGradient(fx, fy, 1, fx, fy, 14);
            flashGrad.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
            flashGrad.addColorStop(0.35, 'rgba(191, 219, 254, 0.85)'); // bluish halo
            flashGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = flashGrad;
            ctx.beginPath();
            ctx.arc(fx, fy, 14, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // Draw digital LED advertising boards at turf boundary (y = 368 to 380)
      ctx.fillStyle = stadiumTheme === 'Day' ? '#0f172a' : '#020617';
      ctx.fillRect(-20, 368, width + 40, 12);

      // Draw glowing horizontal border line for LED boards
      ctx.save();
      ctx.strokeStyle = stadiumTheme === 'Day' ? '#22c55e' : '#10b981';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-20, 368);
      ctx.lineTo(width + 20, 368);
      ctx.stroke();

      // Scrolling text simulation on LED ad board
      ctx.fillStyle = stadiumTheme === 'Day' ? '#22c55e' : '#4ade80';
      ctx.font = "bold 8px 'JetBrains Mono', monospace";
      ctx.textAlign = 'center';
      const numLabels = 5;
      for (let i = 0; i < numLabels; i++) {
        // scroll speed based on real performance clock
        const scrollOffset = (Date.now() / 15) % (width + 240);
        const lx = (i * 220 - scrollOffset + width) % (width + 220) - 100;
        ctx.fillText('⚽ 420-FISH WORLD CUP SIMULATOR ⚽', lx, 377);
      }
      ctx.restore();

      // Draw 6 animated stick-figure spectators on the sidelines reacting dynamically!
      ctx.save();
      const specXPoints = [180, 260, 340, 420, 620, 710];
      specXPoints.forEach((sx, idx) => {
        // Base standing Y just behind the LED board
        const sy = 365;

        // Determine if they are in celebration mode (whenever the ball is in/near the net)
        const isGoalScored = timeToUse >= 0.65;
        
        ctx.save();
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        let jumpY = 0;
        let armAngleLeft = Math.PI * 0.75; // arms resting/cheering angles
        let armAngleRight = Math.PI * 0.25;

        if (isGoalScored) {
          // Dynamic vertical jumping wave based on spectator index
          const jumpPhase = timeToUse * 22 + idx * 1.5;
          jumpY = -Math.abs(Math.sin(jumpPhase)) * 14;

          // Frantic arm waving
          armAngleLeft = -Math.PI * 0.25 + Math.sin(timeToUse * 18 + idx) * 0.4;
          armAngleRight = -Math.PI * 0.75 + Math.cos(timeToUse * 18 + idx) * 0.4;

          // Give active spectators a vibrant glowing outline for high stadium energy at Night!
          if (stadiumTheme === 'Night') {
            ctx.shadowColor = '#38bdf8'; // Sky-400 fan glow
            ctx.shadowBlur = 5;
          }
          ctx.strokeStyle = stadiumTheme === 'Day' ? '#1e293b' : '#38bdf8'; // Blue-green or slate stick figure
        } else {
          // Subtle anticipatory breathing/bobbing
          const breathePhase = timeToUse * 6 + idx;
          jumpY = Math.sin(breathePhase) * 1.2;

          // Rest arms at sides or raised slightly in anticipation
          armAngleLeft = Math.PI * 0.7 + Math.sin(breathePhase) * 0.15;
          armAngleRight = Math.PI * 0.3 - Math.sin(breathePhase) * 0.15;

          ctx.strokeStyle = stadiumTheme === 'Day' ? '#475569' : '#64748b'; // generic neutral slate
        }

        const headY = sy - 21 + jumpY;
        const chestY = sy - 13 + jumpY;
        const hipY = sy + jumpY;

        // 1. Draw Torso
        ctx.beginPath();
        ctx.moveTo(sx, chestY);
        ctx.lineTo(sx, hipY);
        ctx.stroke();

        // 2. Draw Head
        ctx.beginPath();
        ctx.arc(sx, headY, 4.5, 0, Math.PI * 2);
        if (isGoalScored) {
          ctx.fillStyle = '#fef08a'; // excited yellow faces!
          ctx.fill();
        } else {
          ctx.fillStyle = stadiumTheme === 'Day' ? '#94a3b8' : '#334155';
          ctx.fill();
        }
        ctx.stroke();

        // 3. Draw Arms
        // Left Arm
        ctx.beginPath();
        ctx.moveTo(sx, chestY + 2);
        const lx = sx + Math.cos(armAngleLeft) * 12;
        const ly = (chestY + 2) + Math.sin(armAngleLeft) * 12;
        ctx.lineTo(lx, ly);
        ctx.stroke();

        // Right Arm
        ctx.beginPath();
        ctx.moveTo(sx, chestY + 2);
        const rx = sx + Math.cos(armAngleRight) * 12;
        const ry = (chestY + 2) + Math.sin(armAngleRight) * 12;
        ctx.lineTo(rx, ry);
        ctx.stroke();

        // Draw a tiny flag being waved by some of the spectators!
        if (isGoalScored && (idx === 1 || idx === 4)) {
          ctx.save();
          ctx.fillStyle = idx === 1 ? '#f43f5e' : '#3b82f6'; // Team colors rose or blue
          ctx.strokeStyle = stadiumTheme === 'Day' ? '#1e293b' : '#ffffff';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx + 9, ry - 6);
          ctx.lineTo(rx + 9, ry + 2);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        // 4. Draw Legs (simple stance)
        ctx.beginPath();
        ctx.moveTo(sx, hipY);
        ctx.lineTo(sx - 4, sy + 6);
        ctx.moveTo(sx, hipY);
        ctx.lineTo(sx + 4, sy + 6);
        ctx.stroke();

        ctx.restore();
      });
      ctx.restore();

      ctx.restore();
    } else if (stadiumTheme === 'Training Field') {
      // Draw scenic rustic countryside hills and a fence in the background
      ctx.save();
      // Far mountains/hills
      ctx.fillStyle = '#14532d'; // Forest green hill
      ctx.beginPath();
      ctx.moveTo(-20, 380);
      ctx.quadraticCurveTo(width * 0.25, 310, width * 0.5, 350);
      ctx.quadraticCurveTo(width * 0.75, 320, width + 20, 380);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#166534'; // Closer lighter hill
      ctx.beginPath();
      ctx.moveTo(-20, 380);
      ctx.quadraticCurveTo(width * 0.35, 340, width * 0.6, 365);
      ctx.quadraticCurveTo(width * 0.85, 345, width + 20, 380);
      ctx.closePath();
      ctx.fill();

      // Draw a classic chain-link metal training field fence
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.35)';
      ctx.lineWidth = 1;
      const fenceY = 360;
      // Fence post uprights
      for (let x = 0; x < width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, fenceY);
        ctx.lineTo(x, 380);
        ctx.stroke();
      }
      // Diagonal fence weave
      ctx.lineWidth = 0.5;
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.2)';
      for (let x = -20; x < width + 20; x += 10) {
        ctx.beginPath();
        ctx.moveTo(x, fenceY);
        ctx.lineTo(x + 20, 380);
        ctx.moveTo(x + 20, fenceY);
        ctx.lineTo(x, 380);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 2. Draw ground (Beautifully stylized perspective green turf with deep emerald & teal)
    const turfGrad = ctx.createLinearGradient(0, 380, 0, 450);
    if (stadiumTheme === 'Day') {
      turfGrad.addColorStop(0, '#10b981'); // bright lush green
      turfGrad.addColorStop(0.4, '#34d399');
      turfGrad.addColorStop(1, '#059669'); // rich green at bottom
    } else if (stadiumTheme === 'Training Field') {
      turfGrad.addColorStop(0, '#65a30d'); // warm grassy olive green
      turfGrad.addColorStop(0.4, '#84cc16'); // sunny lime
      turfGrad.addColorStop(1, '#4d7c0f'); // deep olive green at bottom
    } else {
      // Night (default)
      turfGrad.addColorStop(0, '#045e44'); // deeper rich emerald at horizon
      turfGrad.addColorStop(0.4, '#065f46');
      turfGrad.addColorStop(1, '#024e39'); // deep emerald at bottom
    }
    ctx.fillStyle = turfGrad;
    ctx.fillRect(-20, 380, width + 40, 70 + 20);

    // Draw alternating turf stripes in 3D perspective (horizontal bands of varying perspective heights)
    const stripes = [
      { y1: 380, y2: 383, color: stadiumTheme === 'Day' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(255, 255, 255, 0.02)' },
      { y1: 383, y2: 388, color: 'rgba(0, 0, 0, 0.07)' },
      { y1: 388, y2: 395, color: stadiumTheme === 'Day' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.03)' },
      { y1: 395, y2: 405, color: 'rgba(0, 0, 0, 0.06)' },
      { y1: 405, y2: 418, color: stadiumTheme === 'Day' ? 'rgba(255, 255, 255, 0.06)' : 'rgba(255, 255, 255, 0.04)' },
      { y1: 418, y2: 435, color: 'rgba(0, 0, 0, 0.05)' },
      { y1: 435, y2: 470, color: stadiumTheme === 'Day' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.05)' },
    ];
    stripes.forEach((stripe) => {
      ctx.fillStyle = stripe.color;
      ctx.fillRect(-20, stripe.y1, width + 40, stripe.y2 - stripe.y1);
    });

    // Draw perspective grass lawn cut line guides slanting towards vanishing point
    ctx.strokeStyle = stadiumTheme === 'Day' ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = -5; i <= 15; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 80 - 100, 380);
      ctx.lineTo(i * 125 - 150, 450);
      ctx.stroke();
    }

    // Draw field white markings (subtle white lines with perspective)
    ctx.strokeStyle = stadiumTheme === 'Day' ? 'rgba(255, 255, 255, 0.75)' : 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 2.5;

    // Goal line (back end of the pitch)
    ctx.beginPath();
    ctx.moveTo(-20, 380);
    ctx.lineTo(width + 20, 380);
    ctx.stroke();

    // Sideline / touchline at the bottom edge of the screen
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.beginPath();
    ctx.moveTo(-20, 448);
    ctx.lineTo(width + 20, 448);
    ctx.stroke();

    // Penalty Area Box in perspective
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    // Top back line of penalty box
    ctx.moveTo(50, 400);
    ctx.lineTo(320, 400);
    // Slanted side line of penalty box in perspective down to bottom sideline
    ctx.lineTo(390, 448);
    ctx.stroke();

    // Goal Box in perspective (smaller inner box)
    ctx.beginPath();
    ctx.moveTo(50, 390);
    ctx.lineTo(150, 390);
    ctx.lineTo(185, 448);
    ctx.stroke();

    // Penalty Spot (centered relative to goal mouth in perspective)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.beginPath();
    ctx.arc(200, 420, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Penalty Arc (semi-circle on the penalty box line)
    ctx.beginPath();
    ctx.arc(200, 420, 40, -Math.PI * 0.15, Math.PI * 0.4);
    ctx.stroke();

    // Corner Arc
    ctx.beginPath();
    ctx.arc(50, 380, 15, 0, Math.PI * 0.5);
    ctx.stroke();

    // Halfway line or field division lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.beginPath();
    ctx.moveTo(700, 380);
    ctx.lineTo(780, 448);
    ctx.stroke();

    // 3. Draw Soccer Goal Net (On the Left)
    // Goal Dimensions
    const postX = 50;
    const backX = 10;
    const topY = 150;
    const bottomY = 380;
    const backTopY = 175;

    // Calculate dynamic net warp / bulging based on ball impact
    let bulge = 0;
    if (time >= 0.65 && time < 0.85) {
      // Bulge decays as a spring-damper wave
      const decayTime = time - 0.65;
      bulge = 30 * Math.sin(decayTime * Math.PI * 4) * Math.exp(-decayTime * 6.5);
    }

    // Net bulge offset function (smooth bell curve centered around impact height 195)
    const getNetXOffset = (yVal: number) => {
      if (bulge === 0) return 0;
      const distFromImpact = Math.abs(yVal - 195);
      const factor = Math.max(0, 1 - distFromImpact / 140); // 1 at center, drops to 0 at goal boundaries
      return -bulge * factor;
    };

    // Draw the structural orange/white goalposts
    ctx.strokeStyle = '#f97316'; // vibrant goalpost orange!
    ctx.lineCap = 'round';
    ctx.lineWidth = 6;
    
    ctx.beginPath();
    ctx.moveTo(postX, bottomY);
    ctx.lineTo(postX, topY); // vertical post
    ctx.lineTo(postX - 5, topY); // small corner elbow
    ctx.stroke();

    // Draw net strings (horizontal & vertical meshes)
    ctx.strokeStyle = 'rgba(100, 116, 139, 0.45)'; // grey rope color
    ctx.lineWidth = 1.2;

    const rows = 12;
    const cols = 6;

    // Draw horizontal net threads
    for (let i = 0; i <= rows; i++) {
      const yVal = topY + ((bottomY - topY) / rows) * i;
      // Net tapers from backX to postX
      const netLeftX = backX + getNetXOffset(yVal);
      const netRightX = postX;
      
      ctx.beginPath();
      ctx.moveTo(netLeftX, yVal);
      ctx.lineTo(netRightX, yVal);
      ctx.stroke();
    }

    // Draw vertical net threads
    for (let i = 0; i <= cols; i++) {
      const colFraction = i / cols;
      
      ctx.beginPath();
      // Connect top slope of goal to the bottom
      for (let j = 0; j <= 10; j++) {
        const rowFraction = j / 10;
        const currentY = lerp(topY, bottomY, rowFraction);
        
        // Calculate dynamic tapered X coordinate
        const defaultX = lerp(backX, postX, colFraction);
        const currentX = defaultX + getNetXOffset(currentY) * (1 - colFraction);

        if (j === 0) {
          ctx.moveTo(currentX, currentY);
        } else {
          ctx.lineTo(currentX, currentY);
        }
      }
      ctx.stroke();
    }

    // Draw top reinforcement bar
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(backX + getNetXOffset(topY), topY + 15);
    ctx.lineTo(postX, topY);
    ctx.stroke();

    // 3b. Draw dynamic stadium spotlight following the player (cones + ground reflections)
    ctx.save();
    // Glowing ground highlight under the player
    const groundSpotlight = ctx.createRadialGradient(playerX, 380, 5, playerX, 385, 120);
    groundSpotlight.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
    groundSpotlight.addColorStop(0.3, 'rgba(239, 246, 255, 0.15)');
    groundSpotlight.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = groundSpotlight;
    ctx.beginPath();
    ctx.ellipse(playerX, 380, 120, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    // Spotlight beam overlay following the player (from both floodlights)
    // Beam 1: Left light source at (150, 40)
    const leftBeamGrad = ctx.createLinearGradient(150, 40, playerX, playerY);
    leftBeamGrad.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
    leftBeamGrad.addColorStop(0.4, 'rgba(239, 246, 255, 0.08)');
    leftBeamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = leftBeamGrad;
    ctx.beginPath();
    ctx.moveTo(150 - 15, 40);
    ctx.lineTo(playerX - 50, playerY);
    ctx.lineTo(playerX + 50, playerY);
    ctx.lineTo(150 + 15, 40);
    ctx.closePath();
    ctx.fill();

    // Beam 2: Right light source at (650, 40)
    const rightBeamGrad = ctx.createLinearGradient(650, 40, playerX, playerY);
    rightBeamGrad.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
    rightBeamGrad.addColorStop(0.4, 'rgba(239, 246, 255, 0.08)');
    rightBeamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = rightBeamGrad;
    ctx.beginPath();
    ctx.moveTo(650 - 15, 40);
    ctx.lineTo(playerX - 50, playerY);
    ctx.lineTo(playerX + 50, playerY);
    ctx.lineTo(650 + 15, 40);
    ctx.closePath();
    ctx.fill();

    // Direct soft radial glow around the player
    const bodyGlow = ctx.createRadialGradient(playerX, playerY, 10, playerX, playerY, 180);
    bodyGlow.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
    bodyGlow.addColorStop(0.5, 'rgba(239, 246, 255, 0.05)');
    bodyGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = bodyGlow;
    ctx.beginPath();
    ctx.arc(playerX, playerY, 180, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 4. Update and Draw Confetti particles
    const activeConfettis = confettis.current.filter((c) => c.alpha > 0.02);
    activeConfettis.forEach((c) => {
      c.x += c.vx;
      c.y += c.vy;
      c.vy += 0.15; // gravity
      c.vx *= 0.98; // wind resistance
      c.rotation += c.rotationSpeed;
      c.alpha -= 0.012; // slow fade

      ctx.save();
      ctx.globalAlpha = c.alpha;
      ctx.fillStyle = c.color;
      ctx.strokeStyle = c.color;
      ctx.lineWidth = 1.5;
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rotation);

      if (c.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, c.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (c.shape === 'star') {
        ctx.beginPath();
        const spikes = 5;
        const outerRadius = c.size / 2;
        const innerRadius = c.size / 4;
        let rot = (Math.PI / 2) * 3;
        const step = Math.PI / spikes;
        let cx = 0, cy = 0;
        ctx.moveTo(0, -outerRadius);
        for (let i = 0; i < spikes; i++) {
          cx = Math.cos(rot) * outerRadius;
          cy = Math.sin(rot) * outerRadius;
          ctx.lineTo(cx, cy);
          rot += step;

          cx = Math.cos(rot) * innerRadius;
          cy = Math.sin(rot) * innerRadius;
          ctx.lineTo(cx, cy);
          rot += step;
        }
        ctx.closePath();
        ctx.fill();
      } else if (c.shape === 'triangle') {
        ctx.beginPath();
        ctx.moveTo(0, -c.size / 2);
        ctx.lineTo(c.size / 2, c.size / 2);
        ctx.lineTo(-c.size / 2, c.size / 2);
        ctx.closePath();
        ctx.fill();
      } else if (c.shape === 'ribbon') {
        ctx.beginPath();
        ctx.fillRect(-c.size / 4, -c.size, c.size / 2, c.size * 2);
      } else {
        // Default square
        ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size);
      }
      ctx.restore();
    });
    confettis.current = activeConfettis;

    // 5. Draw Stickman Shadow on the floor (positions already computed at start of renderFrame)
    const shadowY = 380;
    const shadowAlpha = Math.max(0.05, 0.35 * (1 - Math.abs(root.y) / 250));
    ctx.fillStyle = `rgba(15, 23, 42, ${shadowAlpha})`;
    ctx.beginPath();
    // Shadow scales and gets wider when the player is on the ground
    const shadowWidth = lerp(35, 65, (playerY - 180) / 200);
    ctx.ellipse(playerX, shadowY, shadowWidth, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Draw Stickman Limbs using Volumetric 3D Shader-like curves
    const drawVolumetricLimb = (
      j1: Joint,
      j2: Joint,
      thickness: number,
      palette: KitPalette = playerPalette,
      isOverlay = false
    ) => {
      const x1 = playerX + j1.x;
      const y1 = playerY + j1.y;
      const x2 = playerX + j2.x;
      const y2 = playerY + j2.y;

      if (isOverlay) {
        // Simple neon overlay for skeleton view
        ctx.strokeStyle = '#06b6d4';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        return;
      }

      // Draw volumetric layer 1: Core outer shadow
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = palette.shadow; // dark rich shade
      ctx.lineWidth = thickness + 3.5;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      // Draw volumetric layer 2: Main vibrant body
      ctx.strokeStyle = palette.primary; // Royal Electric Blue
      ctx.lineWidth = thickness;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      // Draw volumetric layer 3: Up-left soft glow highlights
      ctx.strokeStyle = palette.highlight; // Light highlights
      ctx.lineWidth = thickness * 0.45;
      ctx.beginPath();
      ctx.moveTo(x1 - 1.2, y1 - 1.2);
      ctx.lineTo(x2 - 1.2, y2 - 1.2);
      ctx.stroke();

      // Draw volumetric layer 4: Core shine
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = thickness * 0.18;
      ctx.beginPath();
      ctx.moveTo(x1 - 2.0, y1 - 2.0);
      ctx.lineTo(x2 - 2.0, y2 - 2.0);
      ctx.stroke();
    };

    const drawVolumetricHead = (
      headJoint: Joint,
      radius: number,
      palette: KitPalette = playerSkinPalette,
      isOverlay = false
    ) => {
      const hx = playerX + headJoint.x;
      const hy = playerY + headJoint.y;

      if (isOverlay) {
        ctx.strokeStyle = '#06b6d4';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(hx, hy, radius, 0, Math.PI * 2);
        ctx.stroke();
        return;
      }

      // Layer 1: Head Outer Shadow
      ctx.fillStyle = palette.shadow;
      ctx.beginPath();
      ctx.arc(hx, hy, radius + 2.0, 0, Math.PI * 2);
      ctx.fill();

      // Layer 2: Main Head
      ctx.fillStyle = palette.primary;
      ctx.beginPath();
      ctx.arc(hx, hy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Layer 3: Soft highlight (offset top-left)
      const grad = ctx.createRadialGradient(hx - 4, hy - 4, 1, hx, hy, radius);
      grad.addColorStop(0, palette.accent); // soft light-blue
      grad.addColorStop(0.5, palette.primary); // fade to main blue
      grad.addColorStop(1, palette.shadow); // dark edge
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(hx, hy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Layer 4: Glossy core white shine
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.beginPath();
      ctx.arc(hx - 5, hy - 5, radius * 0.22, 0, Math.PI * 2);
      ctx.fill();
    };

    // Draw Goalie Stickman (Custom Color Theme)
    const drawGoalieStickman = (gx: number, gy: number, gPose: SkeletonPose) => {
      const gHip = { x: 0, y: 0 };
      const gShoulderThickness = 17;
      const gArmThickness = 11;
      const gLegThickness = 14;
      const gHeadRadius = 18;

      const drawGoalieLimb = (j1: Joint, j2: Joint, thickness: number, palette: KitPalette = goaliePalette) => {
        const x1 = gx + j1.x;
        const y1 = gy + j1.y;
        const x2 = gx + j2.x;
        const y2 = gy + j2.y;

        // Shadow layer
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = palette.shadow; // dark maroon shadow
        ctx.lineWidth = thickness + 3.0;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Main Body
        ctx.strokeStyle = palette.primary; // bright scarlet red
        ctx.lineWidth = thickness;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Highlighting glow
        ctx.strokeStyle = palette.highlight; // light coral pink highlight
        ctx.lineWidth = thickness * 0.45;
        ctx.beginPath();
        ctx.moveTo(x1 - 1.0, y1 - 1.0);
        ctx.lineTo(x2 - 1.0, y2 - 1.0);
        ctx.stroke();

        // Core shine
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.lineWidth = thickness * 0.18;
        ctx.beginPath();
        ctx.moveTo(x1 - 1.8, y1 - 1.8);
        ctx.lineTo(x2 - 1.8, y2 - 1.8);
        ctx.stroke();
      };

      const drawGoalieHead = (headJoint: Joint, radius: number, palette: KitPalette = goalieSkinPalette) => {
        const hx = gx + headJoint.x;
        const hy = gy + headJoint.y;

        // Shadow
        ctx.fillStyle = palette.shadow;
        ctx.beginPath();
        ctx.arc(hx, hy, radius + 1.8, 0, Math.PI * 2);
        ctx.fill();

        // Main goalie head
        ctx.fillStyle = palette.primary;
        ctx.beginPath();
        ctx.arc(hx, hy, radius, 0, Math.PI * 2);
        ctx.fill();

        // Soft highlight
        const grad = ctx.createRadialGradient(hx - 3, hy - 3, 1, hx, hy, radius);
        grad.addColorStop(0, palette.accent);
        grad.addColorStop(0.5, palette.primary);
        grad.addColorStop(1, palette.shadow);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(hx, hy, radius, 0, Math.PI * 2);
        ctx.fill();

        // Glossy shine
        ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.beginPath();
        ctx.arc(hx - 4, hy - 4, radius * 0.22, 0, Math.PI * 2);
        ctx.fill();
      };

      const drawGoalieGlove = (wristJoint: Joint, elbowJoint: Joint) => {
        const wx = gx + wristJoint.x;
        const wy = gy + wristJoint.y;
        const ex = gx + elbowJoint.x;
        const ey = gy + elbowJoint.y;
        
        // Find direction of forearm to orient the glove
        const dx = wx - ex;
        const dy = wy - ey;
        const len = Math.sqrt(dx * dx + dy * dy) || 1;
        const ux = dx / len;
        const uy = dy / len;

        ctx.save();
        ctx.translate(wx, wy);
        ctx.rotate(Math.atan2(uy, ux));

        // Draw shadow
        ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
        ctx.beginPath();
        ctx.ellipse(0, 0, 11, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw glove body (bright neon lime with orange border/accents)
        ctx.fillStyle = '#22c55e'; // lime/neon green
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(3, 0, 11, 7.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Draw wrist strap
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.rect(-3, -7, 2.5, 14);
        ctx.fill();

        // Draw orange grip stripes on palm
        ctx.strokeStyle = '#f97316';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(3, -4);
        ctx.lineTo(3, 4);
        ctx.moveTo(6, -3);
        ctx.lineTo(6, 3);
        ctx.stroke();

        ctx.restore();
      };

      // Draw Goalie Shadow on turf
      ctx.save();
      const gShadowAlpha = Math.max(0.05, 0.3 * (1 - Math.abs(gy - 340) / 100));
      ctx.fillStyle = `rgba(15, 23, 42, ${gShadowAlpha})`;
      ctx.beginPath();
      const gShadowWidth = lerp(30, 50, (gy - 240) / 110);
      ctx.ellipse(gx, 380, gShadowWidth, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Goalie limb parts depth sorting:
      // 1. Back limbs (Upper elements = jersey, Lower elements = bare skin)
      drawGoalieLimb(gPose.shoulder, gPose.lElbow, gArmThickness, goaliePalette);
      drawGoalieLimb(gPose.lElbow, gPose.lWrist, gArmThickness, goalieSkinPalette);
      drawGoalieLimb(gHip, gPose.lKnee, gLegThickness, goaliePalette);
      drawGoalieLimb(gPose.lKnee, gPose.lAnkle, gLegThickness, goalieSkinPalette);

      // Draw back glove (left hand)
      drawGoalieGlove(gPose.lWrist, gPose.lElbow);

      // 2. Spine/Torso (jersey)
      drawGoalieLimb(gHip, gPose.shoulder, gShoulderThickness, goaliePalette);

      // 3. Head (skin color!)
      drawGoalieHead(gPose.head, gHeadRadius, goalieSkinPalette);

      // 4. Front limbs
      drawGoalieLimb(gPose.shoulder, gPose.rElbow, gArmThickness, goaliePalette);
      drawGoalieLimb(gPose.rElbow, gPose.rWrist, gArmThickness, goalieSkinPalette);
      drawGoalieLimb(gHip, gPose.rKnee, gLegThickness, goaliePalette);
      drawGoalieLimb(gPose.rKnee, gPose.rAnkle, gLegThickness, goalieSkinPalette);

      // Draw front glove (right hand)
      drawGoalieGlove(gPose.rWrist, gPose.rElbow);
    };

    // Draw the full skeletal figure in proper depth order
    const hipJoint: Joint = { x: 0, y: 0 };
    const shoulderThickness = 19;
    const armThickness = 13;
    const legThickness = 16;
    const headRadius = 20;

    if (!showSkeleton) {
      // 1. BACK LIMBS (Left side since player is facing right)
      // Upper arm: Sleeves of Jersey color
      drawVolumetricLimb(pose.shoulder, pose.lElbow, armThickness, playerPalette);
      // Forearm: bare skin tone
      drawVolumetricLimb(pose.lElbow, pose.lWrist, armThickness, playerSkinPalette);
      
      // Upper leg: Shorts of Jersey/Kit color
      drawVolumetricLimb(hipJoint, pose.lKnee, legThickness, playerPalette);
      // Lower leg: bare skin tone
      drawVolumetricLimb(pose.lKnee, pose.lAnkle, legThickness, playerSkinPalette);

      // 2. TORSO / SPINE (Jersey color)
      drawVolumetricLimb(hipJoint, pose.shoulder, shoulderThickness, playerPalette);

      // 3. HEAD (Skin color)
      drawVolumetricHead(pose.head, headRadius, playerSkinPalette);

      // 4. FRONT LIMBS (Right side)
      // Upper arm: Sleeves of Jersey color
      drawVolumetricLimb(pose.shoulder, pose.rElbow, armThickness, playerPalette);
      // Forearm: bare skin tone
      drawVolumetricLimb(pose.rElbow, pose.rWrist, armThickness, playerSkinPalette);
      
      // Upper leg: Shorts of Jersey/Kit color
      drawVolumetricLimb(hipJoint, pose.rKnee, legThickness, playerPalette);
      // Lower leg: bare skin tone
      drawVolumetricLimb(pose.rKnee, pose.rAnkle, legThickness, playerSkinPalette);
    } else {
      // Draw neon skeleton overlay with labels and joint nodes
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 2;
      
      // Draw bones
      drawVolumetricLimb(pose.shoulder, pose.lElbow, armThickness, playerPalette, true);
      drawVolumetricLimb(pose.lElbow, pose.lWrist, armThickness, playerSkinPalette, true);
      drawVolumetricLimb(hipJoint, pose.lKnee, legThickness, playerPalette, true);
      drawVolumetricLimb(pose.lKnee, pose.lAnkle, legThickness, playerSkinPalette, true);
      drawVolumetricLimb(hipJoint, pose.shoulder, shoulderThickness, playerPalette, true);
      drawVolumetricHead(pose.head, headRadius, playerSkinPalette, true);
      drawVolumetricLimb(pose.shoulder, pose.rElbow, armThickness, playerPalette, true);
      drawVolumetricLimb(pose.rElbow, pose.rWrist, armThickness, playerSkinPalette, true);
      drawVolumetricLimb(hipJoint, pose.rKnee, legThickness, playerPalette, true);
      drawVolumetricLimb(pose.rKnee, pose.rAnkle, legThickness, playerSkinPalette, true);

      // Draw glowing joint nodes with names
      const jointsList = [
        { name: 'HIP (Root)', j: hipJoint },
        { name: 'SHOULDER', j: pose.shoulder },
        { name: 'HEAD', j: pose.head },
        { name: 'L-ELBOW', j: pose.lElbow },
        { name: 'L-WRIST', j: pose.lWrist },
        { name: 'R-ELBOW', j: pose.rElbow },
        { name: 'R-WRIST', j: pose.rWrist },
        { name: 'L-KNEE', j: pose.lKnee },
        { name: 'L-ANKLE', j: pose.lAnkle },
        { name: 'R-KNEE', j: pose.rKnee },
        { name: 'R-ANKLE (Foot)', j: pose.rAnkle },
      ];

      jointsList.forEach((item) => {
        const jx = playerX + item.j.x;
        const jy = playerY + item.j.y;

        ctx.fillStyle = '#22d3ee';
        ctx.beginPath();
        ctx.arc(jx, jy, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(jx, jy, 4.5, 0, Math.PI * 2);
        ctx.stroke();

        // Write small technical labels next to joints
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 8px monospace';
        ctx.fillText(item.name, jx + 8, jy + 3);
      });
    }

    // 5b. Draw Goalkeeper stickman (Red)
    const goalieState = getGoaliePose(timeToUse);
    drawGoalieStickman(goalieState.gx, goalieState.gy, goalieState.pose);

    // 6. Draw Soccer Ball (with rotational spins)
    const ball = getBallState(timeToUse);
    if (ball.visible) {
      const ballRadius = 12;

      // Draw ball shadow on the ground
      const ballShadowAlpha = Math.max(0, 0.3 * (1 - ball.y / 360));
      ctx.fillStyle = `rgba(15, 23, 42, ${ballShadowAlpha})`;
      ctx.beginPath();
      ctx.ellipse(ball.x, 380, ballRadius * (1 - ball.y / 500), 4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Draw visual spin trails/wind swooshes if traveling fast through the air
      if (timeToUse < 0.65) {
        ctx.save();
        ctx.translate(ball.x, ball.y);
        ctx.strokeStyle = stadiumTheme === 'Day' ? 'rgba(30, 41, 59, 0.45)' : 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 1.6;
        // The trail curves and wraps around the ball
        const spinAngle = (Date.now() / 60) % (Math.PI * 2);
        
        ctx.beginPath();
        ctx.arc(0, 0, ballRadius + 3.2, spinAngle, spinAngle + Math.PI * 0.7);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, ballRadius + 5.5, spinAngle + Math.PI, spinAngle + Math.PI * 1.7);
        ctx.stroke();
        ctx.restore();
      }

      // Draw the ball white base with outline shadow
      ctx.save();
      ctx.translate(ball.x, ball.y);
      ctx.rotate(ball.rotation);

      // Outer border circle
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.5;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, ballRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Draw standard soccer pentagon meshes inside (clipping to the ball circle)
      ctx.beginPath();
      ctx.arc(0, 0, ballRadius, 0, Math.PI * 2);
      ctx.clip();

      ctx.fillStyle = '#0f172a'; // rich charcoal black panel color

      // Center Pentagon
      const drawPentagon = (cx: number, cy: number, r: number) => {
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
          const px = cx + Math.cos(angle) * r;
          const py = cy + Math.sin(angle) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      };

      // Draw Center panel
      drawPentagon(0, 0, 4.5);

      // Draw 5 Outer border panels connected with tiny lines
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1;

      for (let i = 0; i < 5; i++) {
        const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        // Draw pentagons rotated on the edge
        const ex = Math.cos(angle) * 11;
        const ey = Math.sin(angle) * 11;
        drawPentagon(ex, ey, 4.0);

        // Draw connective stitching line to center pentagon
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * 4.5, Math.sin(angle) * 4.5);
        ctx.lineTo(Math.cos(angle) * 8.0, Math.sin(angle) * 8.0);
        ctx.stroke();
      }

      ctx.restore();
    }

    // Trajectory removed

    // 7. Render interactive Goal Post overlay
    // Left pole front overlay so ball hides behind net but shows on top of post
    ctx.strokeStyle = '#ffffff'; // white front edge
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(postX - 2.5, bottomY);
    ctx.lineTo(postX - 2.5, topY);
    ctx.stroke();

    // 8. Visual Text Celebrations (GOAL! pops up!)
    if (timeToUse >= 0.65 && timeToUse < 1.35) {
      // 8b. Central "G O A L ! ! ⚽" text
      if (timeToUse < 0.95) {
        ctx.save();
        ctx.shadowColor = 'rgba(239, 68, 68, 0.4)';
        ctx.shadowBlur = 12;
        ctx.fillStyle = '#ef4444'; // Red Goal!
        ctx.font = "italic bold 36px 'Space Grotesk', system-ui, sans-serif";
        ctx.textAlign = 'center';
        
        const bounceFraction = (timeToUse - 0.65) / 0.3; // 0 to 1
        const centerScale = 1 + 0.3 * Math.sin(bounceFraction * Math.PI * 2) * Math.exp(-bounceFraction * 4);
        
        ctx.translate(width / 2, 80);
        ctx.scale(centerScale, centerScale);
        
        ctx.fillText('G O A L ! ! ⚽', 0, 0);
        ctx.restore();
      }
    }

    // 8.5 Draw Interactive Foreground Crowd Silhouettes (Front row fans)
    ctx.save();
    const isGoalScored = timeToUse >= 0.65;
    
    // Seeded density of front-row fans across the pitch (from x = -50 to x = 850)
    const fgFansCount = 14;
    for (let i = 0; i < fgFansCount; i++) {
      const fx = -20 + (i / (fgFansCount - 1)) * (width + 40);
      
      // Base height at the edge of the pitch
      const baseFy = 448;
      
      // Bobbing motion
      let bob = Math.sin((time * 4) + i * 1.5) * 1.5;
      let handWave = Math.sin((time * 6) + i * 2.1);
      
      if (isGoalScored) {
        // High-energy jumping and waving when a goal is scored!
        const goalProgress = Math.min(1.0, (timeToUse - 0.65) / 0.35); // peak activity
        const energy = Math.sin(goalProgress * Math.PI); // rises and falls
        
        // Jumps up high with a fast bouncy sine wave
        const jumpHeight = Math.abs(Math.sin(time * 14 + i * 0.8)) * 18 * energy;
        bob = -jumpHeight;
        
        // Fast frantic waving
        handWave = Math.sin(time * 25 + i * 3.0);
      }
      
      const fy = baseFy + bob;
      
      // Fan color is a very dark translucent silhouette
      ctx.fillStyle = stadiumTheme === 'Night' ? 'rgba(8, 12, 24, 0.92)' : 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = stadiumTheme === 'Night' ? 'rgba(30, 41, 59, 0.9)' : 'rgba(51, 65, 85, 0.8)';
      ctx.lineWidth = 1.5;
      
      // Draw head of foreground fan
      ctx.beginPath();
      ctx.arc(fx, fy - 18, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      
      // Draw shoulders/torso
      ctx.beginPath();
      ctx.ellipse(fx, fy + 4, 15, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      
      // Draw raised waving arms
      ctx.save();
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      
      // Left arm waving
      ctx.beginPath();
      ctx.moveTo(fx - 10, fy - 4);
      if (isGoalScored) {
        // Arm high in the air
        ctx.lineTo(fx - 16 + handWave * 4, fy - 22 + handWave * 6);
      } else {
        // Relaxed arm
        ctx.lineTo(fx - 14, fy - 4 + Math.sin(time * 2 + i) * 2);
      }
      ctx.stroke();
      
      // Right arm waving
      ctx.beginPath();
      ctx.moveTo(fx + 10, fy - 4);
      if (isGoalScored) {
        // Arm high in the air
        ctx.lineTo(fx + 16 - handWave * 4, fy - 22 - handWave * 6);
      } else {
        // Relaxed arm
        ctx.lineTo(fx + 14, fy - 4 - Math.sin(time * 2 + i) * 2);
      }
      ctx.stroke();
      
      // Draw waving flags for some fans!
      if (i % 3 === 1) {
        ctx.save();
        ctx.strokeStyle = '#cbd5e1'; // flagpole
        ctx.lineWidth = 1.2;
        const flagPoleX = fx - 16 + (isGoalScored ? handWave * 4 : 0);
        const flagPoleY = fy - 22 + (isGoalScored ? handWave * 6 : 0);
        
        ctx.beginPath();
        ctx.moveTo(fx - 10, fy - 4);
        ctx.lineTo(flagPoleX - 6, flagPoleY - 14);
        ctx.stroke();
        
        // Flag canvas (waving)
        ctx.fillStyle = i % 2 === 0 ? '#ef4444' : '#3b82f6'; // Red or blue flag
        ctx.beginPath();
        ctx.moveTo(flagPoleX - 6, flagPoleY - 14);
        ctx.lineTo(flagPoleX - 18, flagPoleY - 14 + Math.sin(time * 12) * 2);
        ctx.lineTo(flagPoleX - 15, flagPoleY - 8 + Math.sin(time * 12 + 2) * 2);
        ctx.lineTo(flagPoleX - 6, flagPoleY - 8);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      
      ctx.restore();
    }
    ctx.restore();

    ctx.restore(); // Restore camera shake, scale, and translate

    // 9. Fixed-Screen Broadcast HUD Overlays for Cinematic Replay (Scale-invariant)
    if (isReplay) {
      // Widescreen Cinematic Letterbox (Black bars on top and bottom of viewport)
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, width, 22); // Top letterbox
      ctx.fillRect(0, height - 22, width, 22); // Bottom letterbox

      // Blinking red indicator and text labels on HUD
      ctx.save();
      const isBlinkOn = Math.floor(Date.now() / 350) % 2 === 0;
      ctx.fillStyle = isBlinkOn ? '#ef4444' : '#7f1d1d';
      ctx.beginPath();
      ctx.arc(45, 11, 4.2, 0, Math.PI * 2);
      ctx.fill();

      // "LIVE REPLAY" label
      ctx.fillStyle = '#ffffff';
      ctx.font = "bold 10px 'JetBrains Mono', monospace";
      ctx.textAlign = 'left';
      ctx.fillText('INSTANT REPLAY', 58, 14);

      // Camera descriptor
      ctx.fillStyle = '#94a3b8';
      ctx.textAlign = 'center';
      const camLabel = time < 9.0 
        ? 'CAM 2 - REVERSE-ANGLE SIDE PROFILE CLOSE-UP' 
        : 'CAM 3 - REVERSE-ANGLE LOW BEHIND-THE-NET';
      ctx.fillText(camLabel, width / 2, 14);

      // Speed tag
      ctx.fillStyle = '#fbbf24';
      ctx.textAlign = 'right';
      ctx.fillText('SUPER SLOW-MO 0.10X', width - 20, height - 7);

      // Positional stats tag
      ctx.fillStyle = '#94a3b8';
      ctx.textAlign = 'left';
      ctx.fillText(`CAM-TGT: [${Math.round(focalX)}, ${Math.round(focalY)}]`, 20, height - 7);
      ctx.restore();

      // CRT Scanline Overlay Effect
      ctx.save();
      ctx.globalAlpha = 0.045;
      ctx.fillStyle = '#ffffff';
      for (let y = 22; y < height - 22; y += 3) {
        ctx.fillRect(0, y, width, 1.5);
      }
      ctx.restore();
    }
  };

  // Synchronize scrubber action
  const handleScrubChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    jumpToTime(val);
  };

  const handleTogglePlay = () => {
    if (time >= MAX_TIME - 0.1) {
      // restarted from 0
      jumpToTime(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  // Derive active step index and current step info on-the-fly from the current time
  const isReplayForStep = time >= 3.0;
  const timeToUseForStep = isReplayForStep 
    ? (0.45 + ((time - 3.0) / (MAX_TIME - 3.0)) * 0.40) 
    : (time / 3.0);

  let activeStepIndex = 0;
  for (let i = KEYFRAMES.length - 1; i >= 0; i--) {
    if (timeToUseForStep >= KEYFRAMES[i].time) {
      activeStepIndex = i;
      break;
    }
  }
  const currentStep = KEYFRAMES[activeStepIndex] || KEYFRAMES[0];

  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto px-4">
      {/* Interactive Canvas Presentation Card */}
      <div className="relative bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden" id="canvas-card">
        {/* Canvas HUD Overlay */}
        <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap justify-between items-center gap-2 pointer-events-none">
          {/* Ultra-minimalist Scoreboard Overlay */}
          <div className="bg-slate-950/90 backdrop-blur-md border border-slate-800 text-white rounded-md flex items-center shadow-md pointer-events-auto font-mono text-[10px] overflow-hidden select-none">
            <div className="bg-slate-800/95 px-2 py-1 font-bold text-slate-300 max-w-[80px] truncate uppercase">
              {nickname || 'USER'}
            </div>
            <div className="px-2.5 py-1 font-black text-yellow-400 bg-slate-900">
              {scoreCount} - 0
            </div>
            <div className="bg-slate-950 px-2 py-1 text-[9px] text-slate-400 font-bold border-l border-slate-800">
              {time >= 3.0 ? "REPLAY" : "LIVE"}
            </div>
          </div>
        </div>

        {/* 2D HTML5 Canvas */}
        <div className="aspect-[16/9] w-full bg-slate-900 overflow-hidden relative">
          <canvas
            ref={canvasRef}
            className="w-full h-full block touch-none cursor-pointer"
            onClick={handleTogglePlay}
          />
          
          {/* Skeleton view banner if active */}
          {showSkeleton && (
            <div className="absolute top-16 left-4 bg-cyan-900/90 border border-cyan-500/50 text-cyan-200 text-[10px] font-mono px-3 py-1 rounded-md shadow-md">
              SKELETAL TRACKING ACTIVE: 11 DEGREES OF FREEDOM
            </div>
          )}
        </div>

        {/* Interactive Playback Control Bar */}
        <div className="bg-slate-50 border-t border-slate-100 p-4 sm:p-5 flex flex-col gap-3 sm:gap-4">
          {/* Progress Slider (Scrubber) */}
          <div className="flex items-center gap-2 sm:gap-3 w-full">
            <span className="text-xs font-mono font-bold text-blue-600 w-10 text-right shrink-0">
              {Math.round((time / MAX_TIME) * 100)}%
            </span>
            <input
              type="range"
              min="0"
              max={MAX_TIME}
              step="0.001"
              value={time}
              onChange={handleScrubChange}
              className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              style={{
                background: `linear-gradient(to right, #2563eb 0%, #2563eb ${(time / MAX_TIME) * 100}%, #e2e8f0 ${(time / MAX_TIME) * 100}%, #e2e8f0 100%)`
              }}
              id="timeline-scrubber"
            />
            <span className="text-xs font-mono font-medium text-slate-400 w-10 text-left shrink-0">
              100%
            </span>
          </div>

          {/* Controls Panel */}
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 sm:gap-4 w-full">
            {/* Left side: Playback buttons */}
            <div className="flex items-center gap-2 justify-between sm:justify-start w-full sm:w-auto">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleTogglePlay}
                  className={`p-3 rounded-full shadow-md transition-all ${
                    isPlaying
                      ? 'bg-slate-900 hover:bg-slate-800 text-white'
                      : 'bg-blue-600 hover:bg-blue-500 text-white'
                  }`}
                  title={isPlaying ? 'Pause' : 'Play'}
                  id="btn-play-pause"
                >
                  {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                </button>

                <button
                  onClick={() => jumpToTime(0)}
                  className="p-3 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 shadow-sm transition-all"
                  title="Restart Animation"
                  id="btn-restart"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
              </div>

              <div className="h-6 w-[1px] bg-slate-200 mx-1 hidden sm:block" />

              {/* Speed Control Toggle */}
              <div className="bg-slate-200/50 p-1 rounded-full flex gap-1 border border-slate-200 shrink-0">
                <button
                  onClick={() => setSpeed(1.0)}
                  className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${
                    speed === 1.0
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                  }`}
                  id="btn-speed-realtime"
                >
                  Real-time
                </button>
                <button
                  onClick={() => setSpeed(0.25)}
                  className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${
                    speed === 0.25
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                  }`}
                  id="btn-speed-slowmo"
                >
                  Slow-mo
                </button>
              </div>
            </div>

            {/* Right side: Replays & Saving Clip */}
            <div className="flex items-center gap-2 justify-end w-full sm:w-auto">
              {/* Save Clip Button */}
              <button
                onClick={() => {
                  const title = prompt("Enter a name for this clip:") || '';
                  if (title.trim()) {
                    handleSaveClip(title);
                  }
                }}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-all shadow-sm"
                title="Save current bicycle kick setup to replays"
              >
                <Save className="w-4 h-4" />
                <span>Save Clip</span>
              </button>

              {/* View Replays Folder */}
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-full border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 transition-all shadow-sm relative"
                title="Open favorite saved clips"
              >
                <Film className="w-4 h-4" />
                <span>Replays</span>
                {savedClips.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                    {savedClips.length}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Customization Options Bar */}
          <div className="border-t border-slate-200/60 pt-4 flex flex-col gap-4">
            {/* First Row: Nickname & Stadium */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Nickname Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-slate-500" />
                  <span>Scoreboard Nickname</span>
                </label>
                <input
                  type="text"
                  maxLength={12}
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="Enter Nickname"
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-mono"
                />
              </div>

              {/* Stadium Background Selector */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-slate-500" />
                  <span>Stadium Arena</span>
                </label>
                <div className="flex gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200/50">
                  {(['Day', 'Night', 'Training Field'] as const).map((theme) => (
                    <button
                      key={theme}
                      onClick={() => setStadiumTheme(theme)}
                      className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                        stadiumTheme === theme
                          ? 'bg-white text-slate-800 shadow-sm border border-slate-200/50'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {theme}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Second Row: Team Kits Color Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Player Kit Selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                  <Palette className="w-3.5 h-3.5 text-slate-500" />
                  <span>Striker's Kit Color</span>
                </label>
                <div className="flex flex-wrap gap-1.5 bg-slate-100 p-2 rounded-xl border border-slate-200/50">
                  {Object.entries(KIT_PALETTES).map(([key, pal]) => (
                    <button
                      key={key}
                      onClick={() => setPlayerKit(key)}
                      className={`w-6 h-6 rounded-full border-2 transition-all hover:scale-110 flex items-center justify-center relative ${
                        playerKit === key ? 'border-blue-600 ring-2 ring-blue-100' : 'border-white'
                      }`}
                      style={{ backgroundColor: pal.primary }}
                      title={pal.name}
                    >
                      {playerKit === key && (
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Goalie Kit Selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                  <Palette className="w-3.5 h-3.5 text-slate-500" />
                  <span>Goalie's Kit Color</span>
                </label>
                <div className="flex flex-wrap gap-1.5 bg-slate-100 p-2 rounded-xl border border-slate-200/50">
                  {Object.entries(KIT_PALETTES).map(([key, pal]) => (
                    <button
                      key={key}
                      onClick={() => setGoalieKit(key)}
                      className={`w-6 h-6 rounded-full border-2 transition-all hover:scale-110 flex items-center justify-center relative ${
                        goalieKit === key ? 'border-red-600 ring-2 ring-red-100' : 'border-white'
                      }`}
                      style={{ backgroundColor: pal.primary }}
                      title={pal.name}
                    >
                      {goalieKit === key && (
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Third Row: Skin Tone Customization */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Player Skin Tone Selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                  <Palette className="w-3.5 h-3.5 text-slate-500" />
                  <span>Striker's Skin Tone</span>
                </label>
                <div className="flex flex-wrap gap-1.5 bg-slate-100 p-2 rounded-xl border border-slate-200/50">
                  {Object.entries(SKIN_PALETTES).map(([key, pal]) => (
                    <button
                      key={key}
                      onClick={() => setPlayerSkin(key)}
                      className={`w-6 h-6 rounded-full border-2 transition-all hover:scale-110 flex items-center justify-center relative ${
                        playerSkin === key ? 'border-blue-600 ring-2 ring-blue-100' : 'border-white'
                      }`}
                      style={{ backgroundColor: pal.primary }}
                      title={pal.name}
                    >
                      {playerSkin === key && (
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Goalie Skin Tone Selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                  <Palette className="w-3.5 h-3.5 text-slate-500" />
                  <span>Goalie's Skin Tone</span>
                </label>
                <div className="flex flex-wrap gap-1.5 bg-slate-100 p-2 rounded-xl border border-slate-200/50">
                  {Object.entries(SKIN_PALETTES).map(([key, pal]) => (
                    <button
                      key={key}
                      onClick={() => setGoalieSkin(key)}
                      className={`w-6 h-6 rounded-full border-2 transition-all hover:scale-110 flex items-center justify-center relative ${
                        goalieSkin === key ? 'border-red-600 ring-2 ring-red-100' : 'border-white'
                      }`}
                      style={{ backgroundColor: pal.primary }}
                      title={pal.name}
                    >
                      {goalieSkin === key && (
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Third Row: Signature Trick Move Selection */}
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                <Footprints className="w-3.5 h-3.5 text-slate-500" />
                <span>Select Signature Trick Move</span>
              </span>
              <div className="flex flex-wrap sm:flex-nowrap gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200/50">
                {(Object.keys(MOVE_LABELS) as MoveType[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => {
                      setActiveMove(m);
                      setTime(0);
                      setIsPlaying(true);
                    }}
                    className={`flex-1 py-2 px-3 text-xs font-bold rounded-lg transition-all capitalize whitespace-nowrap ${
                      activeMove === m
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'
                    }`}
                  >
                    {MOVE_LABELS[m]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
 
      {/* Cinematic Clips Replays Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in pointer-events-auto">
          <div className="relative bg-white rounded-3xl shadow-2xl border border-slate-100 max-w-md w-full overflow-hidden flex flex-col max-h-[85vh]">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-xl">
                  <Film className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Saved Clips Replay</h3>
                  <p className="text-xs text-slate-500 font-medium">Favorite soccer trick setups</p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
 
            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {savedClips.length === 0 ? (
                <div className="text-center py-10 flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-300">
                    <Star className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">No saved clips yet</p>
                    <p className="text-xs text-slate-400 mt-1 max-w-[200px] mx-auto leading-relaxed">
                      Click "Save Clip" under the playback controls to store your current kick setup!
                    </p>
                  </div>
                </div>
              ) : (
                savedClips.map((clip) => (
                  <div
                    key={clip.id}
                    onClick={() => handleLoadClip(clip)}
                    className="group border border-slate-100 hover:border-blue-200 rounded-2xl p-4 bg-slate-50/50 hover:bg-blue-50/20 cursor-pointer transition-all flex items-center justify-between gap-3"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-800 group-hover:text-blue-600 truncate transition-all">
                          {clip.title}
                        </span>
                        <span className="shrink-0 text-[10px] px-1.5 py-0.5 bg-slate-200/80 rounded font-mono text-slate-500 uppercase font-semibold capitalize">
                          {MOVE_LABELS[clip.moveType] || clip.moveType || 'Bicycle Kick'}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2 text-[11px] text-slate-400 font-mono">
                        <div className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                          <span>Striker: <span className="font-bold text-slate-600">{clip.playerKit}</span></span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                          <span>Goalie: <span className="font-bold text-slate-600">{clip.goalieKit}</span></span>
                        </div>
                        <div className="col-span-2 text-[10px] text-slate-400 mt-1">
                          Nickname: {clip.nickname} • {clip.stadiumTheme} • {clip.timestamp}
                        </div>
                      </div>
                    </div>
 
                    <button
                      onClick={(e) => handleDeleteClip(clip.id, e)}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all shrink-0"
                      title="Delete Clip"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-slate-100 bg-slate-50 text-center">
              <p className="text-[10px] text-slate-400 font-mono font-medium">
                CLIPS SAVED IN LOCAL BROWSER CACHE
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
