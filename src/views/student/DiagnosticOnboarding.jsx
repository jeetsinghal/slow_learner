import React, { useState } from 'react';
import { useLearning } from '../../context/LearningStateContext';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { 
  ClipboardCheck, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  HelpCircle, 
  Sparkles, 
  Brain, 
  Activity, 
  Award, 
  Compass, 
  RefreshCw 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const DiagnosticOnboarding = ({ onFinish }) => {
  const { activeStudent, diagnosticQuestions, recordDiagnosticResult } = useLearning();
  const { lang, t } = useLanguage();
  const { setActiveView } = useAuth();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const currentQ = diagnosticQuestions[currentIndex];
  const totalQuestions = diagnosticQuestions.length;

  const handleSelectOption = (optIdx) => {
    setAnswers(prev => ({
      ...prev,
      [currentQ.id]: optIdx
    }));
  };

  const handleNext = () => {
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex(prev => prev + 1);
      setShowHint(false);
    } else {
      finishAssessment();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setShowHint(false);
    }
  };

  const finishAssessment = () => {
    setIsCompleted(true);
    try {
      confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
    } catch (e) {}

    // Identify detected misconceptions & construct constructive gap records
    const detectedGaps = [];

    diagnosticQuestions.forEach((q) => {
      const selected = answers[q.id];
      if (selected !== undefined && selected !== q.correct) {
        const evidence = q.misconceptionTracker?.[selected] || `Chose incorrect alternative on ${q.domain}.`;
        detectedGaps.push({
          id: `gap-${Date.now()}-${q.id}`,
          subject: q.domain.includes("Numerical") || q.domain.includes("Decimal") ? "Mathematics" : q.domain.includes("Reading") || q.domain.includes("Syntactic") ? "English Language" : "Cognitive Reasoning",
          topic: q.domain,
          concept: q.question.length > 50 ? q.question.substring(0, 48) + "..." : q.question,
          severity: "Medium",
          evidence,
          category: "Conceptual mental model gap",
          recommendedIntervention: `Visual scaffolding + step-by-step worked examples for ${q.domain}`,
          dateDetected: new Date().toISOString().split('T')[0]
        });
      }
    });

    recordDiagnosticResult(activeStudent.id, answers, detectedGaps);
  };

  // Calculate stats for completed view
  const correctCount = diagnosticQuestions.filter(q => answers[q.id] === q.correct).length;
  const overallPct = Math.round((correctCount / totalQuestions) * 100);

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn py-4">
      {!isCompleted ? (
        <div className="glass-panel border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
          {/* Header & Progress Bar */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-indigo-400 font-bold">
                <ClipboardCheck className="w-4 h-4" />
                <span>9-Metric Baseline Diagnostic</span>
              </div>
              <span className="bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-slate-300 font-semibold">
                Question {currentIndex + 1} of {totalQuestions}
              </span>
            </div>

            <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
              <div 
                className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full rounded-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
              />
            </div>
          </div>

          {/* Domain Badge */}
          <div>
            <span className="text-[11px] font-bold px-3 py-1 rounded-lg bg-indigo-950/80 border border-indigo-800 text-indigo-300">
              {lang === 'hi' ? currentQ.domainHi : currentQ.domain}
            </span>
          </div>

          {/* Question Text */}
          <div className="py-2">
            <h2 className="text-base sm:text-lg font-bold text-white leading-relaxed">
              {lang === 'hi' ? currentQ.questionHi : currentQ.question}
            </h2>
          </div>

          {/* Options Grid */}
          <div className="space-y-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = answers[currentQ.id] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 rounded-2xl border text-xs sm:text-sm font-medium transition-all duration-200 flex items-center justify-between group ${
                    isSelected
                      ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-600/20 font-bold'
                      : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`h-7 w-7 rounded-xl flex items-center justify-center text-xs font-bold ${
                      isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </div>
                  {isSelected && <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Hint Drawer */}
          {showHint && (
            <div className="p-4 bg-indigo-950/40 border border-indigo-800/60 rounded-2xl text-xs text-indigo-200 flex items-start gap-2.5 animate-fadeIn">
              <Sparkles className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Scaffolding Prompt:</span>{' '}
                <span>{lang === 'hi' ? currentQ.hintHi : currentQ.hint}</span>
              </div>
            </div>
          )}

          {/* Bottom Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-semibold"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{showHint ? "Hide hint" : "Need a hint?"}</span>
            </button>

            <div className="flex items-center gap-2">
              {currentIndex > 0 && (
                <button
                  onClick={handlePrev}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:bg-slate-800"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}
              <button
                disabled={answers[currentQ.id] === undefined}
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all hover:scale-105"
              >
                <span>{currentIndex + 1 === totalQuestions ? "Submit & View Report" : "Next Question"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Diagnostic Results & Positive Framing Summary */
        <div className="glass-panel border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="text-center space-y-2">
            <div className="h-14 w-14 rounded-3xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center">
              <Award className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black text-white">Diagnostic Profile Complete!</h2>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Constructive, non-stigmatizing baseline of foundational strengths and focus areas.
            </p>
          </div>

          {/* Metric Summary Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
              <p className="text-xs text-slate-400">Baseline Score</p>
              <p className="text-3xl font-extrabold text-white mt-1">{overallPct}%</p>
              <p className="text-[10px] text-slate-500 mt-1">{correctCount} of {totalQuestions} correct</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
              <p className="text-xs text-slate-400">Learning Classification</p>
              <p className={`text-sm font-bold mt-2 ${
                overallPct >= 80 ? 'text-emerald-400' : overallPct >= 60 ? 'text-amber-400' : 'text-rose-400'
              }`}>
                {overallPct >= 80 ? 'On Track' : overallPct >= 60 ? 'Learning Support Active' : 'Targeted Scaffolding'}
              </p>
              <p className="text-[10px] text-slate-500 mt-1">Growth-oriented framework</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
              <p className="text-xs text-slate-400">Personalized Roadmap</p>
              <p className="text-sm font-bold text-indigo-400 mt-2">7-Day Plan Generated</p>
              <p className="text-[10px] text-slate-500 mt-1">Ready in Student Dashboard</p>
            </div>
          </div>

          {/* Domain Breakdown */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Cognitive & Academic Domain Breakdown
            </h4>
            <div className="space-y-2">
              {diagnosticQuestions.map((q) => {
                const isCorrect = answers[q.id] === q.correct;
                return (
                  <div key={q.id} className="bg-slate-950/70 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                    <div className="space-y-0.5">
                      <p className="font-semibold text-slate-200">{q.domain}</p>
                      <p className="text-[11px] text-slate-400">
                        {isCorrect ? q.positiveFeedback : q.misconceptionTracker?.[answers[q.id]] || "Review recommended."}
                      </p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border shrink-0 ml-3 ${
                      isCorrect ? 'bg-emerald-950 text-emerald-400 border-emerald-800' : 'bg-amber-950 text-amber-400 border-amber-800'
                    }`}>
                      {isCorrect ? 'Mastered' : 'Practice Focus'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Finish & Transition Button */}
          <button
            onClick={() => {
              if (onFinish) onFinish();
              setActiveView('dashboard');
            }}
            className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white font-bold text-sm rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-indigo-600/30 transition-all hover:scale-[1.01]"
          >
            <span>Proceed to Personalized Student Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
