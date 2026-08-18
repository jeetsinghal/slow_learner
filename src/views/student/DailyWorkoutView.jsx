import React, { useState } from 'react';
import { useLearning } from '../../context/LearningStateContext';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { 
  CheckCircle2, 
  Flame, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Brain, 
  Layers, 
  BookOpen, 
  Award, 
  RotateCcw,
  Lightbulb,
  CheckCircle
} from 'lucide-react';
import { MemorySequence } from '../../components/games/MemorySequence';
import { FractionManipulative } from '../../components/math/FractionManipulative';
import confetti from 'canvas-confetti';

export const DailyWorkoutView = ({ onCompleteWorkout }) => {
  const { activeStudent, updateStudentMetrics, completeWorkoutDay } = useLearning();
  const { lang, t } = useLanguage();
  const { setActiveView } = useAuth();

  const [currentStep, setCurrentStep] = useState(0); // 0..4 (5 steps)
  const [scaffoldAnswer, setScaffoldAnswer] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [activeRecallAnswer, setActiveRecallAnswer] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const steps = [
    { title: "1. Cognitive Warmup", desc: "Working memory sequence drill", icon: Brain },
    { title: "2. Visual Concept", desc: "Interactive fraction unit bars", icon: Layers },
    { title: "3. Worked Example", desc: "Socratic step breakdown", icon: BookOpen },
    { title: "4. Guided Practice", desc: "Scaffolded problem solving", icon: Sparkles },
    { title: "5. Active Recall", desc: "Low-stakes mastery check", icon: Award }
  ];

  const handleStepComplete = (stepIndex) => {
    if (stepIndex === 4) {
      setIsFinished(true);
      try {
        confetti({ particleCount: 90, spread: 100, origin: { y: 0.6 } });
      } catch (e) {}
      
      const currentDay = activeStudent.remedialPlan?.currentDay || 1;
      completeWorkoutDay(activeStudent.id, currentDay);
      updateStudentMetrics(activeStudent.id, { accuracy: Math.min(100, (activeStudent.metrics.accuracy || 65) + 3) }, 100);
    } else {
      setCurrentStep(stepIndex + 1);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn py-2">
      {/* 5-Step Stepper Bar */}
      <div className="glass-panel border border-slate-800 rounded-3xl p-4 sm:p-5 shadow-xl">
        <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1 scrollbar-none">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            const isCompleted = idx < currentStep || isFinished;
            const isCurrent = idx === currentStep && !isFinished;

            return (
              <div key={idx} className="flex items-center gap-2 shrink-0">
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                  isCurrent 
                    ? 'bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-600/30 scale-105' 
                    : isCompleted 
                    ? 'bg-emerald-950/60 border-emerald-800 text-emerald-300' 
                    : 'bg-slate-900 border-slate-800 text-slate-500'
                }`}>
                  {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Icon className="w-3.5 h-3.5" />}
                  <span className="hidden sm:inline">{s.title}</span>
                  <span className="sm:hidden">{idx + 1}</span>
                </div>
                {idx < steps.length - 1 && (
                  <div className="h-0.5 w-3 bg-slate-800 shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Step Content Container */}
      {!isFinished ? (
        <div className="space-y-6">
          
          {/* STEP 1: Cognitive Memory Warmup */}
          {currentStep === 0 && (
            <div className="space-y-4">
              <div className="text-center space-y-1">
                <h2 className="text-xl font-bold text-white">Step 1: Cognitive Warmup Drill</h2>
                <p className="text-xs text-slate-400">Warm up your working memory capacity before tackling academic concepts.</p>
              </div>

              <MemorySequence onComplete={() => handleStepComplete(0)} />

              <div className="flex justify-end">
                <button
                  onClick={() => handleStepComplete(0)}
                  className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1"
                >
                  <span>Skip warmup to visual concept</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Weak Topic Visual Concept Exploration */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="text-center space-y-1">
                <h2 className="text-xl font-bold text-white">Step 2: Visual Concept Exploration</h2>
                <p className="text-xs text-slate-400">See fractions as physical rectangular bars before calculating with abstract symbols.</p>
              </div>

              <FractionManipulative onSolveSuccess={() => {}} />

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => handleStepComplete(1)}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all hover:scale-105"
                >
                  <span>Continue to Worked Example</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Socratic Worked Example Walkthrough */}
          {currentStep === 2 && (
            <div className="glass-panel border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs">
                  <BookOpen className="w-4 h-4" />
                  <span>Step 3: Worked Example Breakdown</span>
                </div>
                <h2 className="text-lg font-bold text-white">Solving Unlike Denominators: 2/5 + 1/10</h2>
              </div>

              <div className="space-y-4">
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <p className="text-xs font-bold text-indigo-300">Phase 1: Identify the Unit Mismatch</p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    We have <strong>fifths</strong> and <strong>tenths</strong>. Since 10 is a multiple of 5 (5 × 2 = 10), we can convert fifths into tenths!
                  </p>
                </div>

                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <p className="text-xs font-bold text-emerald-300">Phase 2: Scale the Numerator & Denominator</p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Multiply both top and bottom of 2/5 by 2:
                    <br />
                    <span className="font-mono text-sm font-bold text-white">(2 × 2) / (5 × 2) = 4/10</span>
                  </p>
                </div>

                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <p className="text-xs font-bold text-amber-300">Phase 3: Direct Addition of Equal Units</p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Now both are in tenths: <span className="font-mono font-bold text-white">4/10 + 1/10 = 5/10 = 1/2</span>!
                  </p>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="px-4 py-2 bg-slate-900 text-slate-400 rounded-xl text-xs font-semibold"
                >
                  <ArrowLeft className="w-4 h-4 inline mr-1" /> Back
                </button>

                <button
                  onClick={() => handleStepComplete(2)}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all hover:scale-105"
                >
                  <span>Practice Guided Problem</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Guided Scaffolding Practice */}
          {currentStep === 3 && (
            <div className="glass-panel border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs">
                  <Sparkles className="w-4 h-4" />
                  <span>Step 4: Guided Scaffolding Problem</span>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-white">
                  Solve: What is 1/2 + 1/6?
                </h2>
              </div>

              <div className="space-y-3">
                {[
                  { text: "2/8 (Added top and bottom directly)", isCorrect: false, feedback: "Remember: Halves and sixths are different slice sizes!" },
                  { text: "4/6 (or 2/3) (Converted 1/2 into 3/6, then 3/6 + 1/6 = 4/6)", isCorrect: true, feedback: "Spot-on! 1/2 = 3/6, plus 1/6 equals 4/6 (2/3)!" },
                  { text: "2/6 (Kept denominator without converting numerator)", isCorrect: false, feedback: "Don't forget to scale 1/2 by 3 to become 3/6." }
                ].map((opt, idx) => {
                  const isSelected = scaffoldAnswer === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => setScaffoldAnswer(idx)}
                      className={`w-full text-left p-4 rounded-2xl border text-xs sm:text-sm font-medium transition-all ${
                        isSelected
                          ? opt.isCorrect
                            ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200'
                            : 'bg-rose-950/60 border-rose-500 text-rose-200'
                          : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{opt.text}</span>
                        {isSelected && opt.isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                      </div>
                      {isSelected && (
                        <p className="mt-2 text-xs font-semibold pt-2 border-t border-slate-800">
                          {opt.feedback}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-semibold"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{showHint ? "Common denominator is 6 (1/2 = 3/6)" : "Hint: Scale 1/2 to sixths"}</span>
                </button>

                <button
                  disabled={scaffoldAnswer === null}
                  onClick={() => handleStepComplete(3)}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all hover:scale-105"
                >
                  <span>Proceed to Final Recall Check</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: Active Recall Check */}
          {currentStep === 4 && (
            <div className="glass-panel border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                  <Award className="w-4 h-4" />
                  <span>Step 5: Quick Active Recall Challenge</span>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-white">
                  When adding 1/3 and 1/6, what is the common denominator you should use?
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { text: "9 (Sum of 3 + 6)", isCorrect: false },
                  { text: "6 (Since 6 is a multiple of 3)", isCorrect: true },
                  { text: "18 (Product of 3 × 6)", isCorrect: false },
                  { text: "3 (Smallest number)", isCorrect: false }
                ].map((opt, idx) => {
                  const isSelected = activeRecallAnswer === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveRecallAnswer(idx)}
                      className={`p-4 rounded-2xl border text-xs font-semibold text-center transition-all ${
                        isSelected
                          ? opt.isCorrect
                            ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                            : 'bg-rose-950/80 border-rose-500 text-rose-300'
                          : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700'
                      }`}
                    >
                      {opt.text}
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  disabled={activeRecallAnswer === null}
                  onClick={() => handleStepComplete(4)}
                  className="px-8 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-2xl text-xs font-bold flex items-center gap-2 shadow-xl shadow-emerald-600/30 transition-all hover:scale-105"
                >
                  <Award className="w-4 h-4" />
                  <span>Finish Daily Workout & Claim +100 XP</span>
                </button>
              </div>
            </div>
          )}

        </div>
      ) : (
        /* Workout Complete Celebration Screen */
        <div className="glass-panel border border-slate-800 rounded-3xl p-8 text-center space-y-6 shadow-2xl">
          <div className="h-16 w-16 rounded-3xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center animate-bounce">
            <Award className="w-9 h-9" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white">Daily Workout Complete!</h2>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Your daily progress, accuracy gains, and 7-day remedial milestones have been synchronized with your teacher's dashboard.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
            <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
              <p className="text-[10px] text-slate-400 font-medium">XP Earned</p>
              <p className="text-xl font-black text-indigo-400 mt-0.5">+100 XP</p>
            </div>
            <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
              <p className="text-[10px] text-slate-400 font-medium">Daily Streak</p>
              <p className="text-xl font-black text-amber-400 mt-0.5">{activeStudent.streak} Days 🔥</p>
            </div>
            <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
              <p className="text-[10px] text-slate-400 font-medium">Progress</p>
              <p className="text-xl font-black text-emerald-400 mt-0.5">{activeStudent.progressScore}%</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => {
                if (onCompleteWorkout) onCompleteWorkout();
                setActiveView('dashboard');
              }}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all hover:scale-105"
            >
              <span>Back to Student Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                setCurrentStep(0);
                setIsFinished(false);
                setScaffoldAnswer(null);
                setActiveRecallAnswer(null);
              }}
              className="px-5 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-xl text-xs font-semibold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 inline mr-1" /> Replay Workout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
