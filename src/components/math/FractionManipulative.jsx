import React, { useState } from 'react';
import { Layers, ArrowRight, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';

export const FractionManipulative = ({ onSolveSuccess }) => {
  // Fraction 1: 1/4, Fraction 2: 1/3
  const [f1Parts, setF1Parts] = useState(4);
  const [f1Shaded, setF1Shaded] = useState(1);
  const [f2Parts, setF2Parts] = useState(3);
  const [f2Shaded, setF2Shaded] = useState(1);

  const [commonDenom, setCommonDenom] = useState(12);
  const [isConverted, setIsConverted] = useState(false);

  // When converted to 12ths:
  // 1/4 becomes (1 * 3) / 12 = 3/12
  // 1/3 becomes (1 * 4) / 12 = 4/12
  // Total = 7/12
  const f1EquivalentShaded = f1Shaded * (commonDenom / f1Parts);
  const f2EquivalentShaded = f2Shaded * (commonDenom / f2Parts);
  const totalEquivalent = f1EquivalentShaded + f2EquivalentShaded;

  return (
    <div className="glass-panel border border-slate-800 rounded-3xl p-6 text-white max-w-xl mx-auto space-y-6 shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm">
          <Layers className="w-5 h-5" />
          <span>Interactive Visual Fraction Bar Model</span>
        </div>
        <span className="text-xs bg-indigo-950/80 border border-indigo-800 text-indigo-300 px-3 py-1 rounded-full font-semibold">
          Visual Scaffolding
        </span>
      </div>

      <p className="text-xs text-slate-300">
        Explore why <span className="text-indigo-400 font-bold">1/4 + 1/3 ≠ 2/7</span> by looking at unit sizes. Slices must be partitioned to the same size before adding!
      </p>

      {/* Primary Fraction Bars */}
      <div className="space-y-4 bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
        
        {/* Fraction 1 Bar */}
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1.5">
            <span className="text-indigo-300">First Fraction: {f1Shaded}/{f1Parts}</span>
            <span className="text-slate-400">Quarter slices</span>
          </div>
          <div className="h-10 bg-slate-900 rounded-xl overflow-hidden flex border border-slate-700 shadow-inner">
            {Array.from({ length: f1Parts }).map((_, i) => (
              <button
                key={i}
                onClick={() => setF1Shaded(i + 1)}
                className={`flex-1 border-r border-slate-950/50 flex items-center justify-center text-xs font-bold transition-all ${
                  i < f1Shaded 
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white' 
                    : 'bg-slate-800/60 text-slate-500 hover:bg-slate-700/60'
                }`}
              >
                {i < f1Shaded ? `1/${f1Parts}` : ''}
              </button>
            ))}
          </div>
        </div>

        {/* Fraction 2 Bar */}
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1.5">
            <span className="text-emerald-300">Second Fraction: {f2Shaded}/{f2Parts}</span>
            <span className="text-slate-400">Third slices</span>
          </div>
          <div className="h-10 bg-slate-900 rounded-xl overflow-hidden flex border border-slate-700 shadow-inner">
            {Array.from({ length: f2Parts }).map((_, i) => (
              <button
                key={i}
                onClick={() => setF2Shaded(i + 1)}
                className={`flex-1 border-r border-slate-950/50 flex items-center justify-center text-xs font-bold transition-all ${
                  i < f2Shaded 
                    ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white' 
                    : 'bg-slate-800/60 text-slate-500 hover:bg-slate-700/60'
                }`}
              >
                {i < f2Shaded ? `1/${f2Parts}` : ''}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Step Action: Subdivide into Common Denominator */}
      {!isConverted ? (
        <button
          onClick={() => {
            setIsConverted(true);
            onSolveSuccess && onSolveSuccess();
          }}
          className="w-full py-3 bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition-all hover:scale-[1.01]"
        >
          <Sparkles className="w-4 h-4" /> Subdivide to Common Denominator (12ths)
        </button>
      ) : (
        <div className="space-y-4 animate-fadeIn">
          {/* Subdivided 12ths bar */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-indigo-900/60 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-indigo-300">Equivalent Common Units (12ths)</span>
              <span className="text-emerald-400 font-bold">
                {f1EquivalentShaded}/12 + {f2EquivalentShaded}/12 = {totalEquivalent}/12
              </span>
            </div>

            <div className="h-12 bg-slate-900 rounded-xl overflow-hidden flex border border-slate-700 shadow-inner">
              {Array.from({ length: commonDenom }).map((_, i) => {
                const isFromF1 = i < f1EquivalentShaded;
                const isFromF2 = i >= f1EquivalentShaded && i < totalEquivalent;

                return (
                  <div
                    key={i}
                    className={`flex-1 border-r border-slate-950/40 flex items-center justify-center text-[10px] font-bold ${
                      isFromF1 ? 'bg-indigo-600 text-indigo-100' :
                      isFromF2 ? 'bg-emerald-600 text-emerald-100' :
                      'bg-slate-800/40 text-slate-600'
                    }`}
                  >
                    1/12
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
              <span className="flex items-center gap-1.5 text-indigo-300">
                <span className="h-2 w-2 rounded-full bg-indigo-500" /> 1/4 = 3/12
              </span>
              <span className="flex items-center gap-1.5 text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> 1/3 = 4/12
              </span>
              <span className="font-bold text-white">
                Total: 7/12
              </span>
            </div>
          </div>

          <div className="p-3.5 bg-emerald-950/40 border border-emerald-800/80 rounded-xl flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <p className="text-xs text-emerald-300 leading-relaxed">
              <strong>Conceptual Insight:</strong> When units are equal (both in 12ths), we can add numerators directly: <span className="font-mono font-bold">3 + 4 = 7</span> twelfths!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
