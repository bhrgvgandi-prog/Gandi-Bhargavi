/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Track } from './types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'NEON_DRIFT.WAV',
    artist: 'AI_SYNTH_CORE',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '6:12'
  },
  {
    id: '2',
    title: 'CYBER_PULSE.WAV',
    artist: 'AI_SYNTH_CORE',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '7:05'
  },
  {
    id: '3',
    title: 'DIGITAL_HORIZON.WAV',
    artist: 'AI_SYNTH_CORE',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '5:44'
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#00d2ff] font-digital selection:bg-[#ff00ff]/50 relative overflow-hidden uppercase">
      {/* Glitch Art Overlays */}
      <div className="static-noise"></div>
      <div className="absolute inset-0 z-40 pointer-events-none scanlines"></div>

      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col">
        <header className="text-center mb-12 screen-tear">
          <h1 className="flex items-center justify-center gap-3 md:gap-5 text-7xl md:text-9xl font-digital tracking-widest mb-2">
            <div className="w-28 md:w-48 h-[0.85em] bg-[#00d2ff]"></div>
            <span className="text-white leading-none glitch-text" data-text="SNAKE">SNAKE</span>
            <div className="w-28 md:w-48 h-[0.85em] bg-[#ff00ff]"></div>
          </h1>
          <p className="text-[#ff00ff] tracking-widest text-2xl mt-4 animate-pulse">
            &gt;&gt; SYSTEM.OVERRIDE_ACTIVE // RETRO_PROTOCOL_INITIATED
          </p>
        </header>

        <main className="flex-1 flex flex-col lg:flex-row items-start justify-center gap-12 max-w-6xl mx-auto w-full">
          <div className="flex-1 w-full flex justify-center border-4 border-[#00d2ff] p-4 relative bg-black">
            <div className="absolute top-0 left-0 bg-[#00d2ff] text-black px-3 py-1 text-xl font-bold">
              EXEC: SNAKE.EXE
            </div>
            <SnakeGame />
          </div>
          
          <div className="w-full lg:w-96 shrink-0 border-4 border-[#ff00ff] p-4 relative bg-black">
            <div className="absolute top-0 left-0 bg-[#ff00ff] text-black px-3 py-1 text-xl font-bold">
              EXEC: AUDIO_UPLINK.SH
            </div>
            <MusicPlayer tracks={DUMMY_TRACKS} />
          </div>
        </main>
        
        <footer className="text-center mt-12 text-[#00d2ff]/70 text-2xl">
          <p>TERMINAL_ID: 0x8F9A // CONNECTION_SECURE</p>
        </footer>
      </div>
    </div>
  );
}
