import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Drifter",
    artist: "AI Audio Labs",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "from-cyan-500 to-blue-600"
  },
  {
    id: 2,
    title: "Cybernetic Pulse",
    artist: "SynthOS",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "from-fuchsia-500 to-purple-600"
  },
  {
    id: 3,
    title: "Digital Horizon",
    artist: "MIND.EXE",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "from-lime-400 to-emerald-600"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };
  
  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const toggleMute = () => setIsMuted(!isMuted);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnd = () => {
    skipForward();
  };

  return (
    <div className="bg-slate-900 border border-fuchsia-500/50 rounded-xl p-6 shadow-[0_0_20px_rgba(217,70,239,0.15)] flex flex-col sm:flex-row gap-6 items-center backdrop-blur-md">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      {/* Album Art Placeholder */}
      <div className={`w-24 h-24 sm:w-32 sm:h-32 rounded-lg bg-gradient-to-br ${currentTrack.color} shadow-[0_0_15px_currentColor] opacity-80 flex items-center justify-center flex-shrink-0 animate-pulse`}>
        <div className="w-8 h-8 rounded-full bg-slate-900 shadow-inner"></div>
      </div>

      <div className="flex-1 w-full flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400 font-mono tracking-wider drop-shadow-sm">
          {currentTrack.title}
        </h2>
        <p className="text-slate-400 font-mono text-sm mt-1">{currentTrack.artist}</p>

        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-slate-800 rounded-full mt-4 overflow-hidden relative">
          <div 
            className="absolute top-0 left-0 h-full bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)] transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={skipBack}
              className="text-slate-300 hover:text-cyan-400 transition-colors p-2 rounded-full hover:bg-cyan-950/30"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            <button 
              onClick={togglePlay}
              className="text-slate-900 bg-fuchsia-500 hover:bg-fuchsia-400 transition-all p-3 rounded-full shadow-[0_0_15px_rgba(217,70,239,0.5)] hover:shadow-[0_0_25px_rgba(217,70,239,0.8)]"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
            </button>
            <button 
              onClick={skipForward}
              className="text-slate-300 hover:text-cyan-400 transition-colors p-2 rounded-full hover:bg-cyan-950/30"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
          
          <button 
            onClick={toggleMute}
            className="text-slate-400 hover:text-fuchsia-400 transition-colors"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
