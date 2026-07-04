/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import BicycleKickCanvas from './components/BicycleKickCanvas';
import * as SoundEffects from './components/AudioEngine';
import { Play, Flame, Info, Award, HelpCircle, Volume2, Music, Shield, Compass, BookOpen } from 'lucide-react';

export default function App() {
  const handleTestSound = (type: 'whoosh' | 'kick' | 'net' | 'landing' | 'cheer') => {
    if (type === 'whoosh') SoundEffects.playWhoosh(0.7);
    if (type === 'kick') SoundEffects.playKick(0.8);
    if (type === 'net') SoundEffects.playNet(0.8);
    if (type === 'landing') SoundEffects.playLanding(0.6);
    if (type === 'cheer') SoundEffects.playCheer(0.5);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans pb-16">
      {/* Sleek Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm" id="main-header">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-2 rounded-xl shadow-md shadow-blue-500/20">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-black tracking-tight text-slate-900 uppercase">
                420-FISH WORLD CUP SIMULATOR
              </h1>
              <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest font-semibold">
                Skeletal 2D Motion Analysis
              </p>
            </div>
          </div>
          

        </div>
      </header>

      {/* Main Body */}
      <main className="max-w-4xl mx-auto mt-8 flex flex-col gap-8">
        
        {/* Intro & Welcome Hero */}
        <div className="px-4 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6" id="welcome-hero">
          <div className="flex-1 flex flex-col gap-1">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-none uppercase">
              Master the Ultimate <br className="hidden md:inline" /> Soccer Strike
            </h2>
            <p className="text-sm text-slate-500 max-w-lg leading-relaxed mt-2">
              Explore the intricate body mechanics, muscle wind-ups, and scissor rotations required to execute a high-quality bicycle kick. Use the interactive controls below to study each step.
            </p>
          </div>
        </div>

        {/* Core Animation Canvas Segment */}
        <BicycleKickCanvas />
      </main>

      {/* Footer */}
      <footer className="mt-16 text-center text-slate-400 text-xs py-8 border-t border-slate-200 bg-white">
        © 2026 420-FISH WORLD CUP SIMULATOR. All rights reserved.
      </footer>
    </div>
  );
}
