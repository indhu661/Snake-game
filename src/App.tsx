import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Cpu, Activity, ShieldAlert } from 'lucide-react';

export default function App() {
  const [highScore, setHighScore] = useState(0);
  const [currentScore, setCurrentScore] = useState(0);

  const handleScoreUpdate = (score: number) => {
    setCurrentScore(score);
    if (score > highScore) setHighScore(score);
  };

  return (
    <div className="min-h-screen bg-black-pure text-cyan selection:bg-magenta selection:text-black overflow-hidden font-mono relative digital-grid">
      <div className="scanline" />
      
      {/* HUD HEADER */}
      <header className="relative z-10 border-b-2 border-cyan/30 bg-black/40 backdrop-blur-sm px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <motion.div 
            animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 5 }}
            className="w-12 h-12 border-2 border-magenta p-1 bg-magenta/10"
          >
            <Cpu className="text-magenta w-full h-full" />
          </motion.div>
          <div>
            <h1 className="text-3xl font-black tracking-widest glitch uppercase" data-text="PULSE_PROTOCOL">PULSE_PROTOCOL</h1>
            <div className="flex gap-2 text-[10px] text-magenta/60">
              <span className="animate-pulse">[SYSTEM_ACTIVE]</span>
              <span>[KERNEL_v0.4.2]</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-12">
          <div className="hidden md:block">
            <div className="text-[10px] text-white/40 uppercase mb-1">High_Score_Log</div>
            <div className="text-2xl font-black text-white tracking-widest bg-white/5 px-4 border-r-2 border-magenta">
              {highScore.toString().padStart(6, '0')}
            </div>
          </div>
          <div className="flex gap-3">
            <div className="w-8 h-8 border border-cyan/40 flex items-center justify-center hover:bg-cyan/10 cursor-pointer">
              <Terminal size={16} />
            </div>
            <div className="w-8 h-8 border border-magenta/40 flex items-center justify-center hover:bg-magenta/10 cursor-pointer text-magenta">
              <ShieldAlert size={16} />
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT FEED */}
        <div className="lg:col-span-3 space-y-6 hidden lg:block">
          <div className="border-2 border-cyan/20 p-4 bg-cyan/5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-2 bg-cyan" />
            <div className="absolute top-0 right-0 w-2 h-2 bg-cyan" />
            <div className="absolute bottom-0 left-0 w-2 h-2 bg-cyan" />
            <div className="absolute bottom-0 right-0 w-2 h-2 bg-cyan" />
            
            <h2 className="text-xs font-black text-cyan mb-4 uppercase tracking-[0.2em] border-b border-cyan/20 pb-2">Diagnostic_Readout</h2>
            <div className="space-y-4">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-white/40">CPU_LOAD</span>
                <div className="h-4 border border-cyan/30 p-[2px] bg-black">
                  <motion.div 
                    animate={{ width: ['40%', '80%', '60%', '95%', '50%'] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="h-full bg-cyan/50" 
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-white/40">MEMORY_FRAGMENTATION</span>
                <div className="h-4 border border-magenta/30 p-[2px] bg-black">
                  <motion.div 
                    animate={{ width: ['20%', '15%', '40%', '30%', '25%'] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                    className="h-full bg-magenta/50" 
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="border-2 border-magenta/20 p-4 bg-magenta/5 font-mono text-[10px] space-y-1">
            <p className="text-magenta/80">&gt; BOOTING_SNAKE_MODULE...</p>
            <p className="text-magenta/80">&gt; ALLOCATING_BUFFERS...</p>
            <p className="text-magenta/80">&gt; ERROR: NULL_PTR at 0x00FF23 (ignored)</p>
            <p className="text-magenta/80">&gt; GRID_RENDER_PASS_1: OK</p>
            <p className="text-white">&gt; USER_CONNECTED: {Math.random().toString(16).slice(2, 10).toUpperCase()}</p>
            <motion.p 
              animate={{ opacity: [1, 0, 1] }} 
              transition={{ duration: 0.5, repeat: Infinity }}
              className="text-cyan font-bold"
            >
              &gt; STANDBY_FOR_INPUT_
            </motion.p>
          </div>
        </div>

        {/* CENTER CONSOLE */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="relative p-2 border-4 border-cyan/40 bg-black shadow-[0_0_50px_rgba(0,243,255,0.1)]">
            <div className="absolute -top-6 -left-6 w-12 h-12 border-t-4 border-l-4 border-magenta pointer-events-none" />
            <div className="absolute -bottom-6 -right-6 w-12 h-12 border-b-4 border-r-4 border-magenta pointer-events-none" />
            
            <div className="absolute top-2 right-4 text-[10px] text-cyan/40 animate-pulse font-bold tracking-widest">
              LIVE_FEED_01
            </div>
            
            <SnakeGame onScoreUpdate={handleScoreUpdate} />
          </div>
          
          <div className="mt-8 grid grid-cols-3 gap-4 w-full">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-1 bg-cyan/10 overflow-hidden">
                <motion.div 
                  animate={{ x: ['-100%', '100%'] }} 
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                  className="h-full w-1/2 bg-cyan/40" 
                />
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT DECK */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div className="relative">
            <div className="absolute -top-3 -right-3 text-[10px] bg-magenta text-black px-2 py-0.5 font-bold italic skew-x-[-20deg]">
              BROADCASTING
            </div>
            <MusicPlayer />
          </div>
          
          <div className="p-4 border border-white/10 bg-white/5 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Activity size={14} className="text-cyan" />
              <span className="text-[10px] font-black uppercase tracking-widest">Global_Status</span>
            </div>
            <div className="grid grid-cols-4 gap-1 h-12">
              {Array.from({ length: 24 }).map((_, i) => (
                <motion.div 
                  key={i}
                  animate={{ opacity: [0.1, 0.5, 0.1] }}
                  transition={{ duration: Math.random() * 2 + 1, repeat: Infinity }}
                  className="bg-cyan/20 border border-cyan/10"
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 h-10 border-t-2 border-magenta/30 bg-black/80 backdrop-blur-md px-6 flex items-center justify-between z-20 overflow-hidden">
        <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest italic">
          <span className="flex items-center gap-2"><span className="w-2 h-2 bg-magenta shadow-[0_0_5px_#ff00ff]" /> LINK_ESTABLISHED</span>
          <span className="text-white/20">|</span>
          <span className="glitch" data-text="LATENCY_INJECTED">LATENCY_INJECTED</span>
        </div>
        <div className="flex gap-8 text-[10px] font-mono">
          <span className="text-cyan/60">TS: {new Date().getTime()}</span>
          <span className="text-magenta/60">0xDEADBEEF</span>
        </div>
      </footer>
    </div>
  );
}
