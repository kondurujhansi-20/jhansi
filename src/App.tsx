import React from 'react';
import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen py-8 px-4 flex flex-col items-center">
      <header className="mb-12 text-center w-full max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 via-fuchsia-500 to-lime-400 pb-2 drop-shadow-[0_0_10px_rgba(217,70,239,0.5)] font-mono tracking-tighter">
          NEON SNAKE & GROOVES
        </h1>
        <p className="text-slate-400 font-mono mt-2 uppercase tracking-widest text-sm">
          Cybernetic Audio-Visual Experience
        </p>
      </header>

      <main className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Snake Game Area - Takes up more space */}
        <div className="lg:col-span-7 xl:col-span-8 flex justify-center w-full">
          <div className="w-full max-w-lg">
            <SnakeGame />
          </div>
        </div>

        {/* Music Player Area - Sidebar on desktop, below game on mobile */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6">
          <div className="bg-cyan-950/20 border border-cyan-500/30 rounded-lg p-4 backdrop-blur-sm">
            <h3 className="text-cyan-400 font-mono text-sm tracking-widest mb-2 flex items-center justify-between">
              <span>SYSTEM.AUDIO</span>
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></span>
            </h3>
            <p className="text-slate-400 text-xs font-mono mb-4">
              AI Generated BGM Active. Use controls below to navigate the soundscape.
            </p>
            <MusicPlayer />
          </div>

          <div className="bg-fuchsia-950/20 border border-fuchsia-500/30 rounded-lg p-6 backdrop-blur-sm shadow-[inset_0_0_20px_rgba(217,70,239,0.05)]">
            <h3 className="text-fuchsia-400 font-mono text-sm tracking-widest mb-4">
              NEON_TERMINAL v1.0
            </h3>
            <ul className="text-slate-400 text-xs font-mono space-y-2 opacity-80">
              <li className="flex gap-2">
                <span className="text-fuchsia-500">&gt;</span> STATUS: ONLINE
              </li>
              <li className="flex gap-2">
                <span className="text-fuchsia-500">&gt;</span> SNAKE_ENGINE: RUNNING
              </li>
              <li className="flex gap-2">
                <span className="text-fuchsia-500">&gt;</span> AUDIO_CORE: LOADED
              </li>
              <li className="flex gap-2 animate-pulse mt-4">
                <span className="text-cyan-400">_</span> Awaiting user input...
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
