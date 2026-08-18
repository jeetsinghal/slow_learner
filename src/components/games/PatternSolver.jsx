import React, { useState } from 'react';
import { matrixPatterns } from '../../data/mockDatabase';
import { useLanguage } from '../../context/LanguageContext';
import { Sparkles, CheckCircle2, HelpCircle, ArrowRight, RotateCcw, Lightbulb } from 'lucide-react';
import confetti from 'canvas-confetti';

export const PatternSolver = ({ onComplete }) => {
  const { lang } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);

  const pattern = matrixPatterns[currentIndex];

  const handleSelect = (idx) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === pattern.correct) {
      setScore(prev => prev + 1);
      try {
        confetti({ particleCount: 30, spread: 50, origin: { y: 0.8 } });
      } catch (e) {}
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < matrixPatterns.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setShowHint(false);
    } else {
      onComplete && onComplete({
        skill: "Spatial Pattern Induction",
        score: Math.round(((score + (selectedOption === pattern.correct ? 1 : 0)) / matrixPatterns.length) * 100),
        xp: 50
      });
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setShowHint(false);
    setScore(0);
  };

  return (
    <div className="glass-panel border border-slate-800 rounded-3xl p-6 text-white max-w-lg mx-auto shadow-2xl space-y-5">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm">
          <Sparkles className="w-5 h-5" />
          <span>{lang === 'hi' ? pattern.titleHi : pattern.title}</span>
        </div>
        <span className="text-xs bg-slate-800 border border-slate-700 px-3 py-1 rounded-full text-slate-300 font-semibold">
          Puzzle {currentIndex + 1} / {matrixPatterns.length}
        </span>
      </div>

      {/* Description */}
      <p className="text-xs text-slate-300">
        {lang === 'hi' ? pattern.descriptionHi : pattern.description}
      </p>

      {/* 3x3 Matrix Grid */}
      <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 grid grid-cols-3 gap-2.5 max-w-xs mx-auto text-center">
        {pattern.grid.map((row, rIdx) => 
          row.map((cell, cIdx) => (
            <div 
              key={`${rIdx}-${cIdx}`}
              className={`h-16 flex items-center justify-center rounded-xl border text-xl font-bold transition-all ${
                cell === '❓' 
                  ? 'bg-indigo-950/60 border-indigo-500/80 text-indigo-300 shadow-inner animate-pulse-subtle' 
                  : 'bg-slate-900/90 border-slate-800 text-slate-100'
              }`}
            >
              {cell}
            </div>
          ))
        )}
      </div>

      {/* Option Selection Grid */}
      <div className="space-y-2">
        <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider text-center">
          Select the matching piece:
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {pattern.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === pattern.correct;
            let btnStyle = "bg-slate-900 border-slate-800 hover:border-slate-600 text-slate-200";

            if (isAnswered) {
              if (isCorrect) {
                btnStyle = "bg-emerald-950/80 border-emerald-500 text-emerald-300 font-bold shadow-lg shadow-emerald-900/30";
              } else if (isSelected) {
                btnStyle = "bg-rose-950/80 border-rose-500 text-rose-300";
              } else {
                btnStyle = "bg-slate-900/40 border-slate-800/40 text-slate-600 opacity-50";
              }
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleSelect(idx)}
                className={`h-14 rounded-xl border text-base font-semibold transition-all duration-150 flex items-center justify-center ${btnStyle}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hint & Explanation Banner */}
      {isAnswered && (
        <div className={`p-4 rounded-2xl border text-xs space-y-1.5 ${
          selectedOption === pattern.correct 
            ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300' 
            : 'bg-slate-900 border-slate-800 text-slate-300'
        }`}>
          <div className="flex items-center gap-1.5 font-bold">
            {selectedOption === pattern.correct ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Correct Deduction!</span>
              </>
            ) : (
              <>
                <HelpCircle className="w-4 h-4 text-amber-400" />
                <span>Let's look at the underlying logic:</span>
              </>
            )}
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            {pattern.explanation}
          </p>
        </div>
      )}

      {/* Bottom Nav / Next */}
      <div className="flex items-center justify-between pt-2">
        {!isAnswered ? (
          <button
            onClick={() => setShowHint(!showHint)}
            className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            {showHint ? "Look at row rules closely" : "Need a hint?"}
          </button>
        ) : (
          <div />
        )}

        {isAnswered && (
          <button
            onClick={handleNext}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 ml-auto shadow-md shadow-indigo-600/30 transition-all hover:scale-105"
          >
            <span>{currentIndex + 1 === matrixPatterns.length ? "Finish Drill" : "Next Puzzle"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
