import React, { useState, useEffect, useRef } from 'react';
import { Target, Zap, RotateCcw, CheckCircle2, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

export const FocusSprint = ({ onComplete }) => {
  const [gameState, setGameState] = useState('idle'); // 'idle' | 'running' | 'completed'
  const [targetNumber, setTargetNumber] = useState(7);
  const [gridItems, setGridItems] = useState([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [streak, setStreak] = useState(0);
  const timerRef = useRef(null);

  const generateGrid = (target) => {
    const items = [];
    for (let i = 0; i < 16; i++) {
      // 35% probability of being the target
      const isTarget = Math.random() < 0.35;
      const val = isTarget ? target : Math.floor(Math.random() * 9) + 1;
      items.push({ id: `${Date.now()}-${i}`, value: val });
    }
    setGridItems(items);
  };

  const startGame = () => {
    const target = Math.floor(Math.random() * 8) + 2;
    setTargetNumber(target);
    setScore(0);
    setStreak(0);
    setTimeLeft(15);
    setGameState('running');
    generateGrid(target);

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setGameState('completed');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleCellClick = (item) => {
    if (gameState !== 'running') return;

    if (item.value === targetNumber) {
      setScore(s => s + 10 * (streak + 1));
      setStreak(st => st + 1);
      // Refresh matching grid
      generateGrid(targetNumber);
    } else {
      setStreak(0);
      setScore(s => Math.max(0, s - 5));
    }
  };

  useEffect(() => {
    if (gameState === 'completed') {
      try {
        confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
      } catch (e) {}
      onComplete && onComplete({
        skill: "Selective Attention & Processing Speed",
        score,
        xp: Math.min(80, Math.round(score / 3))
      });
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState]);

  return (
    <div className="glass-panel border border-slate-800 rounded-3xl p-6 text-white text-center max-w-md mx-auto shadow-2xl space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
          <Target className="w-5 h-5" />
          <span>Focus Sprint (Attention Drill)</span>
        </div>
        <span className="text-xs bg-slate-800 border border-slate-700 px-3 py-1 rounded-full text-slate-300 font-semibold">
          ⏱️ {timeLeft}s Left
        </span>
      </div>

      {gameState === 'running' && (
        <div className="p-3 bg-indigo-950/60 border border-indigo-800 rounded-2xl flex items-center justify-around text-xs">
          <div>
            <span className="text-slate-400">Target:</span>{' '}
            <span className="font-extrabold text-lg text-indigo-300">[{targetNumber}]</span>
          </div>
          <div>
            <span className="text-slate-400">Score:</span>{' '}
            <span className="font-bold text-emerald-400">{score}</span>
          </div>
          <div>
            <span className="text-slate-400">Combo:</span>{' '}
            <span className="font-bold text-amber-400">{streak}x</span>
          </div>
        </div>
      )}

      {gameState === 'idle' && (
        <div className="py-6 space-y-4">
          <p className="text-xs text-slate-300">
            Click only the highlighted target number as fast as possible to build rapid visual attention and filter distractions.
          </p>
          <button
            onClick={startGame}
            className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 rounded-2xl font-bold text-sm shadow-lg shadow-emerald-600/30 transition-all hover:scale-[1.02]"
          >
            Start Attention Sprint (15s)
          </button>
        </div>
      )}

      {gameState === 'running' && (
        <div className="grid grid-cols-4 gap-2.5 max-w-xs mx-auto py-2">
          {gridItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleCellClick(item)}
              className="h-14 rounded-xl bg-slate-900 border border-slate-700 hover:border-indigo-400 active:scale-95 text-lg font-bold text-slate-100 flex items-center justify-center transition-all shadow-sm"
            >
              {item.value}
            </button>
          ))}
        </div>
      )}

      {gameState === 'completed' && (
        <div className="py-4 space-y-4">
          <div className="p-4 bg-emerald-950/60 border border-emerald-800 rounded-2xl text-left flex items-center gap-3">
            <Award className="w-8 h-8 text-emerald-400 shrink-0" />
            <div>
              <p className="text-sm font-bold text-emerald-300">Sprint Complete!</p>
              <p className="text-xs text-slate-300">Final Score: <span className="font-bold text-white">{score} pts</span></p>
            </div>
          </div>
          <button
            onClick={startGame}
            className="w-full py-3 bg-slate-800 hover:bg-slate-700 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 border border-slate-700"
          >
            <RotateCcw className="w-4 h-4" /> Try Again
          </button>
        </div>
      )}
    </div>
  );
};
