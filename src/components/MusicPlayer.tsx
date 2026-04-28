import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Activity, Layout } from 'lucide-react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'BIT_CRUSH_01',
    artist: 'KERNEL_ERROR',
    albumArt: 'https://picsum.photos/seed/glitch1/400/400',
    duration: 184,
    color: '#ff00ff'
  },
  {
    id: '2',
    title: 'VOID_WALKER',
    artist: 'NULL_POINTER',
    albumArt: 'https://picsum.photos/seed/glitch2/400/400',
    duration: 212,
    color: '#00f3ff'
  },
  {
    id: '3',
    title: 'SIGNAL_LOST',
    artist: 'DATA_DRIFT',
    albumArt: 'https://picsum.photos/seed/glitch3/400/400',
    duration: 156,
    color: '#ffffff'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setProgress(prev => {
          if (prev >= currentTrack.duration) {
            handleSkip(1);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentTrack]);

  const handleSkip = (direction: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setProgress(0);
      setCurrentTrackIndex(prev => (prev + direction + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
      setIsTransitioning(false);
    }, 200);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-[360px] bg-black border-2 border-white/20 p-2 shadow-[20px_20px_0_rgba(255,0,255,0.1)]">
      <div className="relative border border-white/10 bg-black p-4">
        
        {/* ALBUM ART WITH GLITCH OVERLAY */}
        <div className="relative aspect-square overflow-hidden mb-6 border-2 border-cyan/40 bg-white/5">
          <motion.img
            key={currentTrack.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ 
              opacity: isTransitioning ? 0.5 : 1, 
              x: isTransitioning ? [0, 10, -10, 0] : 0,
              filter: isTransitioning ? 'hue-rotate(90deg) contrast(200%)' : 'none'
            }}
            src={currentTrack.albumArt}
            alt={currentTrack.title}
            className="w-full h-full object-cover grayscale brightness-75 contrast-125"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
          
          {/* Signal Indicator */}
          <div className="absolute top-2 left-2 flex gap-1">
            {Array.from({ length: 4 }).map((_, i) => (
              <motion.div 
                key={i}
                animate={{ height: isPlaying ? [4, 12, 4] : 4 }}
                transition={{ duration: 0.3, repeat: Infinity, delay: i * 0.1 }}
                className="w-1 bg-cyan"
              />
            ))}
          </div>
        </div>

        {/* METADATA */}
        <div className="mb-6 space-y-1">
          <h3 className="text-2xl font-black text-white italic truncate tracking-tighter glitch" data-text={currentTrack.title}>
            {currentTrack.title}
          </h3>
          <div className="flex items-center gap-2">
            <Activity size={10} className="text-magenta" />
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">{currentTrack.artist}</p>
          </div>
        </div>

        {/* PROGRESS BOX */}
        <div className="bg-white/5 p-3 border-l-4 border-magenta mb-8 relative overflow-hidden">
          <div className="flex justify-between text-[10px] font-black text-white/30 uppercase mb-2">
            <span className="flex items-center gap-1"><div className="w-1 h-1 bg-magenta" /> STREAMING</span>
            <span>{formatTime(progress)} / {formatTime(currentTrack.duration)}</span>
          </div>
          <div className="h-2 w-full bg-black border border-white/10 relative">
            <motion.div 
              className="h-full absolute top-0 left-0 bg-white"
              animate={{ width: `${(progress / currentTrack.duration) * 100}%` }}
              transition={{ ease: "steps(20)" }}
            />
          </div>
        </div>

        {/* CONTROLS */}
        <div className="flex items-center justify-between px-2">
          <button 
            onClick={() => handleSkip(-1)}
            className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white/10 active:bg-magenta transition-all"
          >
            <SkipBack size={18} />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 bg-white text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
          </button>

          <button 
            onClick={() => handleSkip(1)}
            className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white/10 active:bg-magenta transition-all"
          >
            <SkipForward size={18} />
          </button>
        </div>

        {/* INDUSTRIAL ACCENTS */}
        <div className="absolute top-0 right-0 p-1 flex gap-1 opacity-20">
          <div className="w-1 h-1 bg-white" />
          <div className="w-1 h-1 bg-white" />
          <div className="w-1 h-1 bg-white" />
        </div>
      </div>
      
      <div className="p-3 font-mono text-[8px] text-white/20 uppercase flex justify-between">
        <span>AUDIO_CHANNEL_01</span>
        <span>BR_128kbps_vbr</span>
      </div>
    </div>
  );
}
