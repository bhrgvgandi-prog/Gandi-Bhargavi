import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';
import { Track } from '../types';

interface MusicPlayerProps {
  tracks: Track[];
}

export function MusicPlayer({ tracks }: MusicPlayerProps) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = tracks[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    handleNext();
  };

  return (
    <div className="bg-black border-2 border-[#ff00ff] p-6 w-full max-w-md mx-auto flex flex-col gap-6 mt-8">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onEnded={handleEnded}
      />
      
      <div className="flex justify-between items-start border-b-2 border-[#ff00ff]/50 pb-4">
        <div className="flex flex-col">
          <span className="text-[#ff00ff] text-xl mb-1">&gt;&gt; CURRENT_AUDIO_STREAM:</span>
          <h3 className="text-[#00d2ff] font-bold text-4xl tracking-wider uppercase glitch-text" data-text={currentTrack.title}>
            {currentTrack.title}
          </h3>
          <p className="text-[#ff00ff] text-2xl mt-2">[{currentTrack.artist}]</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-2 border-[#00d2ff] p-3 bg-[#00d2ff]/10">
        <button onClick={() => setIsMuted(!isMuted)} className="text-[#00d2ff] hover:text-[#ff00ff] hover:bg-[#00d2ff]/20 p-2 transition-colors">
          {isMuted ? <VolumeX size={28} /> : <Volume2 size={28} />}
        </button>
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={volume} 
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="w-full mx-4 accent-[#ff00ff] cursor-pointer"
        />
      </div>

      <div className="flex justify-between items-center bg-[#00d2ff]/10 border-2 border-[#00d2ff] p-4">
        <button onClick={handlePrev} className="text-[#00d2ff] hover:text-black hover:bg-[#00d2ff] p-3 transition-colors">
          <SkipBack size={36} />
        </button>
        <button 
          onClick={handlePlayPause} 
          className="bg-[#ff00ff] text-black p-5 hover:bg-[#00d2ff] hover:text-black transition-colors border-2 border-transparent hover:border-white"
        >
          {isPlaying ? <Pause size={44} fill="currentColor" /> : <Play size={44} fill="currentColor" className="ml-2" />}
        </button>
        <button onClick={handleNext} className="text-[#00d2ff] hover:text-black hover:bg-[#00d2ff] p-3 transition-colors">
          <SkipForward size={36} />
        </button>
      </div>
      
      <div className="flex justify-between text-2xl text-[#ff00ff] mt-2 border-t-2 border-[#ff00ff]/50 pt-4">
        <span>INDEX: 0{currentTrackIndex + 1}</span>
        <span>T_MINUS: {currentTrack.duration}</span>
      </div>
    </div>
  );
}
