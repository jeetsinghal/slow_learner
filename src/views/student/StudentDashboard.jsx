import React, { useState } from 'react';
import { useLearning } from '../../context/LearningStateContext';
import { useLanguage } from '../../context/LanguageContext';
import { MetricCard } from '../../components/common/MetricCard';
import { 
  Flame, 
  Award, 
  TrendingUp, 
  Brain, 
  Play, 
  CheckCircle2, 
  Sparkles, 
  Compass, 
  Clock, 
  BookOpen, 
  Zap, 
  Target, 
  Activity, 
  ArrowRight,
  ClipboardCheck
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar } from 'recharts';
import { MemorySequence } from '../../components/games/MemorySequence';
import { PatternSolver } from '../../components/games/PatternSolver';
import { FocusSprint } from '../../components/games/FocusSprint';

export const StudentDashboard = ({ onStartWorkout, onStartDiagnostic }) => {
  const { activeStudent, updateStudentMetrics } = useLearning();
  const { lang, t } = useLanguage();

  const [activeGameTab, setActiveGameTab] = useState('memory'); // 'memory' | 'pattern' | 'focus'

  const currentPlan = activeStudent.remedialPlan;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner / Welcome */}
      <div className="glass-panel border border-indigo-900/50 rounded-3xl p-6 sm:p-8 relative overflow-hidden bg-gradient-to-r from-indigo-950/40 via-slate-900/90 to-slate-900/90 shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-800 text-indigo-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>{t.student.welcome}, {activeStudent.name}!</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Ready for your 5-minute micro workout?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Targeted practice designed for your unique learning path: <strong className="text-indigo-300">{currentPlan?.topic || "Fractions & Problem Solving"}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onStartWorkout}
              className="px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-2 shadow-xl shadow-indigo-600/30 transition-all hover:scale-105"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>{t.student.startWorkout}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onStartDiagnostic}
              className="px-4 py-3.5 bg-slate-900/80 border border-slate-700 hover:border-slate-600 text-slate-300 rounded-2xl font-semibold text-xs flex items-center gap-1.5 transition-colors"
            >
              <ClipboardCheck className="w-4 h-4 text-indigo-400" />
              <span>Retake Diagnostic</span>
            </button>
          </div>
        </div>

        {/* Decorative background blur */}
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* 4 Core Scannable Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title={t.common.learningScore}
          value={`${activeStudent.progressScore}%`}
          subtitle={t.common.nonIqNotice}
          trend="+8% this week"
          trendType="positive"
          color="indigo"
          icon={Activity}
          badge="Steady Growth"
        />

        <MetricCard
          title={t.common.streak}
          value={`${activeStudent.streak} ${t.common.days}`}
          subtitle="Consistency builds mastery"
          trend="Active today"
          trendType="positive"
          color="amber"
          icon={Flame}
          badge="Habit Tracker"
        />

        <MetricCard
          title={t.common.xp}
          value={`${activeStudent.xp} XP`}
          subtitle="Earned from workouts & drills"
          trend="+150 today"
          trendType="positive"
          color="emerald"
          icon={Award}
          badge="Level 4 Scholar"
        />

        <MetricCard
          title="Learning Support Status"
          value={activeStudent.status}
          subtitle="Active 7-day adaptive roadmap"
          trend="Day 3 of 7"
          trendType="neutral"
          color={activeStudent.status === 'On Track' ? 'emerald' : 'sky'}
          icon={TrendingUp}
          badge="In Progress"
        />
      </div>

      {/* Main Grid: 7-Day Support Journey & Growth Trend Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Progress Trends (AreaChart) & Brain Gym */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Progress Chart */}
          <div className="glass-panel border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-indigo-400" />
                  <span>{t.student.progressChartTitle}</span>
                </h3>
                <p className="text-[11px] text-slate-400">Weekly accuracy growth compared with sustained focus duration</p>
              </div>
              <span className="text-xs bg-slate-900 border border-slate-800 text-emerald-400 px-3 py-1 rounded-full font-semibold">
                +14% Improvement
              </span>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activeStudent.metricsHistory || []}>
                  <defs>
                    <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="focGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" stroke="#64748b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={11} tickLine={false} domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#090d16', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                    itemStyle={{ color: '#f8fafc' }}
                  />
                  <Area type="monotone" dataKey="accuracy" stroke="#6366f1" strokeWidth={2.5} fill="url(#accGrad)" name="Accuracy %" />
                  <Area type="monotone" dataKey="retention" stroke="#10b981" strokeWidth={2} fill="url(#focGrad)" name="Retention %" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Cognitive Brain Gym (Interactive Games Hub) */}
          <div className="glass-panel border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Brain className="w-4 h-4 text-purple-400" />
                  <span>{t.student.gamesTitle}</span>
                </h3>
                <p className="text-[11px] text-slate-400">Low-stakes games designed to exercise working memory, attention, and spatial induction</p>
              </div>

              {/* Game Selector Tabs */}
              <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
                {[
                  { id: 'memory', label: "Memory Matrix", icon: Brain },
                  { id: 'pattern', label: "Spatial Puzzles", icon: Sparkles },
                  { id: 'focus', label: "Focus Sprint", icon: Target }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveGameTab(tab.id)}
                    className={`px-3 py-1 rounded-lg font-semibold transition-colors flex items-center gap-1.5 ${
                      activeGameTab === tab.id 
                        ? 'bg-indigo-600 text-white shadow-sm' 
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Active Game Container */}
            <div className="pt-2">
              {activeGameTab === 'memory' && (
                <MemorySequence onComplete={() => updateStudentMetrics(activeStudent.id, { workingMemory: 75 }, 60)} />
              )}
              {activeGameTab === 'pattern' && (
                <PatternSolver onComplete={() => updateStudentMetrics(activeStudent.id, { spatialReasoning: 80 }, 50)} />
              )}
              {activeGameTab === 'focus' && (
                <FocusSprint onComplete={() => updateStudentMetrics(activeStudent.id, { focusDurationMin: 16 }, 40)} />
              )}
            </div>
          </div>
        </div>

        {/* Right Column: 7-Day Targeted Support Roadmap & Badges */}
        <div className="space-y-6">
          
          {/* 7-Day Remedial Journey Card */}
          <div className="glass-panel border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">{t.student.journeyTitle}</h3>
                  <p className="text-[11px] text-slate-400 truncate max-w-[170px]">{currentPlan?.topic || "Fractions Mastery"}</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800">
                {currentPlan ? `Day ${currentPlan.currentDay} / 7` : 'Active'}
              </span>
            </div>

            {/* Schedule List */}
            <div className="space-y-2.5">
              {currentPlan?.schedule?.map((item) => {
                const isCompleted = item.status === 'completed';
                const isInProgress = item.status === 'in-progress';

                return (
                  <div
                    key={item.day}
                    className={`p-3 rounded-2xl border text-xs flex items-center justify-between transition-all ${
                      isCompleted 
                        ? 'bg-emerald-950/20 border-emerald-800/50 text-emerald-200' 
                        : isInProgress 
                        ? 'bg-indigo-950/40 border-indigo-600/80 text-white shadow-lg shadow-indigo-950/40 ring-1 ring-indigo-500/40' 
                        : 'bg-slate-950/60 border-slate-800/80 text-slate-500'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`h-6 w-6 rounded-lg flex items-center justify-center text-[10px] font-bold ${
                        isCompleted ? 'bg-emerald-900/60 text-emerald-300' :
                        isInProgress ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-500'
                      }`}>
                        {item.day}
                      </span>
                      <div className="space-y-0.5">
                        <p className="font-semibold leading-tight">{item.title}</p>
                        <p className="text-[10px] opacity-70">{item.date}</p>
                      </div>
                    </div>

                    <div>
                      {isCompleted && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                      {isInProgress && <span className="h-2 w-2 rounded-full bg-indigo-400 animate-ping inline-block" />}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={onStartWorkout}
              className="w-full py-3 bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
            >
              <span>Continue Current Day Workout</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Badges & Achievements */}
          <div className="glass-panel border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span>{t.student.badgesTitle}</span>
            </h3>

            <div className="grid grid-cols-3 gap-2.5">
              {[
                { title: "Early Bird", desc: "5 morning workouts", icon: "🌅", color: "border-amber-500/40 bg-amber-500/10" },
                { title: "Memory Titan", desc: "Level 3 in Matrix", icon: "🧠", color: "border-indigo-500/40 bg-indigo-500/10" },
                { title: "Streak Master", desc: "6 days in a row", icon: "🔥", color: "border-emerald-500/40 bg-emerald-500/10" }
              ].map((badge, idx) => (
                <div key={idx} className={`p-3 rounded-2xl border ${badge.color} text-center space-y-1`}>
                  <span className="text-2xl block">{badge.icon}</span>
                  <p className="text-[11px] font-bold text-slate-200">{badge.title}</p>
                  <p className="text-[9px] text-slate-400">{badge.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
