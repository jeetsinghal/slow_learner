import React, { useState, useEffect, useRef } from 'react';
import { Play, CheckCircle2, RotateCcw, Brain, Zap, Volume2, VolumeX, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const MemorySequence = ({ onComplete }) => {
  const [sequence, setSequence] = useState([]);
  const [userStep, setUserStep] = useState(0);
  const [isPlayingSeq, setIsPlayingSeq] = useState(false);
  const [activeTile, setActiveTile] = useState(null);
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [status, setStatus] = useState("idle"); // 'idle' | 'playing' | 'success' | 'failed'
  const [soundEnabled, setSoundEnabled] = useState(true);

  const audioCtxRef = useRef(null);

  const playTone = (frequency = 440) => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch (e) {
      // AudioContext not permitted or supported
    }
  };

  const tiles = [
    { id: 0, label: "A", color: "bg-indigo-500 hover:bg-indigo-400", activeColor: "bg-indigo-300 ring-4 ring-indigo-200 shadow-indigo-500/50 shadow-2xl scale-105", freq: 261.63 }, // C4
    { id: 1, label: "B", color: "bg-emerald-500 hover:bg-emerald-400", activeColor: "bg-emerald-300 ring-4 ring-emerald-200 shadow-emerald-500/50 shadow-2xl scale-105", freq: 329.63 }, // E4
    { id: 2, label: "C", color: "bg-amber-500 hover:bg-amber-400", activeColor: "bg-amber-300 ring-4 ring-amber-200 shadow-amber-500/50 shadow-2xl scale-105", freq: 392.00 }, // G4
    { id: 3, label: "D", color: "bg-rose-500 hover:bg-rose-400", activeColor: "bg-rose-300 ring-4 ring-rose-200 shadow-rose-500/50 shadow-2xl scale-105", freq: 523.25 }  // C5
  ];

  const startLevel = (nextLevel = 1) => {
    setLevel(nextLevel);
    setUserStep(0);
    setStatus("playing");
    setIsPlayingSeq(true);

    const seqLength = nextLevel + 2; // Level 1: 3 steps, Level 2: 4 steps, Level 3: 5 steps
    const newSeq = Array.from({ length: seqLength }, () => Math.floor(Math.random() * 4));
    setSequence(newSeq);

    // Playback sequence to user
    newSeq.forEach((tileId, idx) => {
      setTimeout(() => {
        setActiveTile(tileId);
        playTone(tiles[tileId].freq);
        setTimeout(() => setActiveTile(null), 380);
        if (idx === newSeq.length - 1) {
          setTimeout(() => setIsPlayingSeq(false), 450);
        }
      }, (idx + 1) * 650);
    });
  };

  const handleTileClick = (id) => {
    if (isPlayingSeq || status !== "playing") return;

    setActiveTile(id);
    playTone(tiles[id].freq);
    setTimeout(() => setActiveTile(null), 200);

    if (id === sequence[userStep]) {
      const nextStep = userStep + 1;
      setScore(prev => prev + 15 * (combo + 1));

      if (nextStep === sequence.length) {
        setCombo(prev => prev + 1);
        if (level >= 3) {
          setStatus("success");
          try {
            confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
          } catch (e) {}
          onComplete && onComplete({
            skill: "Working Memory & Executive Retention",
            score: 100,
            xp: 60,
            levelReached: level
          });
        } else {
          setTimeout(() => startLevel(level + 1), 600);
        }
      } else {
        setUserStep(nextStep);
      }
    } else {
      setStatus("failed");
      setCombo(0);
    }
  };

  return (
    <div className="glass-panel border border-slate-800 rounded-3xl p-6 text-white text-center max-w-md mx-auto shadow-2xl relative overflow-hidden">
      {/* Header bar */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm">
          <Brain className="w-5 h-5 text-indigo-400 animate-pulse" />
          <span>Working Memory Matrix</span>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setSoundEnabled(!soundEnabled)} 
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
            title={soundEnabled ? "Mute Tones" : "Enable Tones"}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <span className="text-xs bg-slate-800/90 border border-slate-700 px-3 py-1 rounded-full text-slate-300 font-semibold">
            Stage {level} / 3
          </span>
        </div>
      </div>

      {/* Instruction text */}
      <p className="text-xs text-slate-400 mb-6 min-h-[20px]">
        {isPlayingSeq 
          ? "🎧 Observe and memorize the glowing sequence..." 
          : status === "playing" 
          ? `👉 Replay the pattern! (Step ${userStep + 1} of ${sequence.length})` 
          : status === "idle"
          ? "Stimulate your working memory retention with audio-visual recall."
          : status === "failed"
          ? "Learning is iterative! Give it another try."
          : "Fantastic retention and pattern recall!"}
      </p>

      {/* Grid of 4 interactive colored tiles */}
      <div className="grid grid-cols-2 gap-3.5 mb-6">
        {tiles.map((t) => {
          const isGlow = activeTile === t.id;
          return (
            <button
              key={t.id}
              disabled={isPlayingSeq || status !== "playing"}
              onClick={() => handleTileClick(t.id)}
              className={`h-24 rounded-2xl transition-all duration-200 transform active:scale-95 flex items-center justify-center font-bold text-xl text-white/90 shadow-md ${
                isGlow ? t.activeColor : t.color
              } ${isPlayingSeq || status !== 'playing' ? 'cursor-not-allowed opacity-90' : 'cursor-pointer'}`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Dynamic Action Buttons & Status */}
      {status === "idle" && (
        <button
          onClick={() => startLevel(1)}
          className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
        >
          <Play className="w-4 h-4" /> Start Memory Drill
        </button>
      )}

      {status === "failed" && (
        <div className="space-y-3">
          <p className="text-rose-400 text-xs font-semibold">Sequence missed! Memory builds with regular practice.</p>
          <button
            onClick={() => startLevel(1)}
            className="w-full py-3 bg-slate-800 hover:bg-slate-700 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition-colors border border-slate-700"
          >
            <RotateCcw className="w-4 h-4" /> Replay from Stage 1
          </button>
        </div>
      )}

      {status === "success" && (
        <div className="p-4 bg-emerald-950/60 border border-emerald-800 rounded-2xl flex items-center justify-between">
          <div className="flex items-center gap-3 text-left">
            <div className="p-2 bg-emerald-500/20 rounded-xl text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-emerald-300">Memory Target Reached!</p>
              <p className="text-xs text-emerald-400/80">+60 XP &bull; Working Memory Boost</p>
            </div>
          </div>
          <button
            onClick={() => startLevel(1)}
            className="px-3 py-1.5 bg-emerald-900/60 hover:bg-emerald-800 text-emerald-200 text-xs font-semibold rounded-xl border border-emerald-700 transition-colors"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
};
