import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, RefreshCw, Play, Pause, Zap } from 'lucide-react';
import { Point, GameStatus } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 };
const BASE_SPEED = 140;

export default function SnakeGame({ onScoreUpdate }: { onScoreUpdate: (score: number) => void }) {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [status, setStatus] = useState<GameStatus>('idle');
  const [score, setScore] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(p => p.x === newFood.x && p.y === newFood.y)) break;
    }
    setFood(newFood);
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    onScoreUpdate(0);
    setStatus('playing');
    generateFood(INITIAL_SNAKE);
  };

  const moveSnake = useCallback(() => {
    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      if (prevSnake.some(p => p.x === newHead.x && p.y === newHead.y)) {
        setStatus('gameover');
        setIsGlitching(true);
        setTimeout(() => setIsGlitching(false), 500);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => {
          const newScore = s + 10;
          onScoreUpdate(newScore);
          return newScore;
        });
        generateFood(newSnake);
        setIsGlitching(true);
        setTimeout(() => setIsGlitching(false), 100);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, generateFood, onScoreUpdate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (status === 'playing') {
      const speed = Math.max(60, BASE_SPEED - Math.floor(score / 50) * 5);
      gameLoopRef.current = setInterval(moveSnake, speed);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [status, moveSnake, score]);

  return (
    <div id="game-interface" className={`relative flex flex-col items-center p-4 transition-transform duration-75 ${isGlitching ? 'translate-x-1 translate-y-1 scale-105' : ''}`}>
      <div className="mb-4 flex items-center justify-between w-full max-w-[400px]">
        <div className="flex items-center gap-4 bg-cyan/10 px-4 py-1 border border-cyan/30">
          <Zap className="text-magenta" size={16} />
          <span className="text-3xl font-black text-cyan italic tracking-[0.2em] glitch" data-text={score.toString().padStart(6, '0')}>
            {score.toString().padStart(6, '0')}
          </span>
        </div>
        <div className="flex gap-2">
          {status === 'playing' ? (
            <button 
              onClick={() => setStatus('paused')}
              className="p-2 border-2 border-magenta text-magenta hover:bg-magenta hover:text-black transition-colors"
            >
              <Pause size={20} />
            </button>
          ) : (
            <button 
              onClick={status === 'paused' ? () => setStatus('playing') : resetGame}
              className="p-2 border-2 border-cyan text-cyan hover:bg-cyan hover:text-black transition-colors"
            >
              <Play size={20} />
            </button>
          )}
        </div>
      </div>

      <div 
        className="relative bg-black-pure border-4 border-magenta/40 overflow-hidden box-content"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}
      >
        {/* Snake Rendering */}
        {snake.map((p, i) => (
          <motion.div
            key={`${i}-${p.x}-${p.y}`}
            className={`absolute ${i === 0 ? 'bg-white z-10' : 'bg-cyan'}`}
            initial={false}
            animate={{ 
              x: p.x * 20, 
              y: p.y * 20 
            }}
            transition={{ duration: 0.1, ease: "linear" }}
            style={{ 
              width: 18, 
              height: 18, 
              margin: 1,
              boxShadow: i === 0 ? '0 0 15px #00f3ff' : 'none'
            }}
          >
            {i === 0 && <div className="absolute inset-0 bg-magenta/30 animate-pulse" />}
          </motion.div>
        ))}

        {/* Food Rendering */}
        <motion.div
          className="absolute bg-magenta"
          animate={{ 
            opacity: [1, 0.4, 1],
            scale: [1, 1.2, 0.8, 1],
            rotate: [0, 90, 180, 270, 360]
          }}
          transition={{ duration: 0.5, repeat: Infinity, ease: "steps(4)" }}
          style={{ 
            left: food.x * 20 + 2, 
            top: food.y * 20 + 2, 
            width: 16, 
            height: 16 
          }}
        />

        <AnimatePresence>
          {status === 'gameover' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-magenta/90"
            >
              <h2 className="text-6xl font-black text-black mb-2 tracking-tighter uppercase leading-none skew-x-[-10deg]">
                FATAL_ERROR
              </h2>
              <p className="text-black font-black mb-8 border-b-4 border-black pb-1 uppercase">BUFFER_OVERFLOW @ SNAKE_CORE</p>
              <button 
                onClick={resetGame}
                className="flex items-center gap-3 px-10 py-3 bg-black text-white font-black text-xl hover:scale-105 active:scale-95 transition-all"
              >
                <RefreshCw size={24} />
                REBOOT_VITAL_SIGNS
              </button>
            </motion.div>
          )}

          {(status === 'idle' || status === 'paused') && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md border-4 border-cyan"
            >
              <button 
                onClick={status === 'paused' ? () => setStatus('playing') : resetGame}
                className="group relative p-10 border-4 border-cyan hover:bg-cyan hover:text-black transition-all"
              >
                <Play size={64} fill="currentColor" />
              </button>
              <div className="mt-6 flex flex-col items-center gap-1">
                <span className="text-cyan font-black text-xl tracking-[0.4em] uppercase">SYSTEM_READY</span>
                <span className="text-cyan/40 text-xs font-bold animate-pulse uppercase">Waiting for access command</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* HUD Overlay */}
        <div className="absolute bottom-2 left-2 flex gap-4 text-[8px] font-black pointer-events-none text-white/20">
          <span>DIR_X: {direction.x}</span>
          <span>DIR_Y: {direction.y}</span>
          <span>SPEED: {Math.max(60, BASE_SPEED - Math.floor(score / 50) * 5)}ms</span>
        </div>
      </div>
      
      <div className="mt-8 flex gap-8">
        <div className="flex flex-col items-center gap-1">
          <div className="w-4 h-4 bg-cyan" />
          <span className="text-[8px] text-cyan/40 font-black uppercase">Data_Stream</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="w-4 h-4 bg-magenta" />
          <span className="text-[8px] text-magenta/40 font-black uppercase">Corrupt_Bit</span>
        </div>
      </div>
    </div>
  );
}
