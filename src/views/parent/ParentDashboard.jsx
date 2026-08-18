import React, { useState } from 'react';
import { useLearning } from '../../context/LearningStateContext';
import { useLanguage } from '../../context/LanguageContext';
import { parentHomeActivities } from '../../data/mockDatabase';
import { 
  Users, 
  Heart, 
  Lightbulb, 
  TrendingUp, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  MessageSquare, 
  Send, 
  HelpCircle, 
  Award,
  BookOpen
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

export const ParentDashboard = () => {
  const { activeStudent, addTeacherNote } = useLearning();
  const { lang, t } = useLanguage();

  const [parentMessage, setParentMessage] = useState("");
  const [messageSent, setMessageSent] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState(parentHomeActivities[0]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!parentMessage.trim()) return;

    addTeacherNote(activeStudent.id, `Parent note: "${parentMessage}"`, "Sunita Sharma (Parent)");
    setParentMessage("");
    setMessageSent(true);
    setTimeout(() => setMessageSent(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn py-2">
      {/* Header Banner */}
      <div className="glass-panel border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-3 bg-gradient-to-r from-amber-950/30 via-slate-900/90 to-slate-900/90 shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-800 text-amber-300 text-xs font-semibold">
          <Heart className="w-3.5 h-3.5 text-rose-400" />
          <span>Non-Stigmatizing Family Growth Portal</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white">
          {activeStudent.name}'s Weekly Learning Journey
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
          {t.parent.subtitle}
        </p>
      </div>

      {/* 3 Core Strength & Growth Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-panel border border-slate-800 rounded-3xl p-5 shadow-xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Mathematics Growth</span>
            <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded-full font-bold">
              Steady Progress
            </span>
          </div>
          <p className="text-2xl font-black text-white">46% → {activeStudent.metrics.accuracy}%</p>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Confidence noticeably improving with visual fraction bar models!
          </p>
        </div>

        <div className="glass-panel border border-slate-800 rounded-3xl p-5 shadow-xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Sustained Focus Time</span>
            <span className="text-[10px] bg-indigo-950 text-indigo-400 border border-indigo-800 px-2 py-0.5 rounded-full font-bold">
              +4 Mins Growth
            </span>
          </div>
          <p className="text-2xl font-black text-white">8m → {activeStudent.metrics.focusDurationMin} mins</p>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Completing 5-minute cognitive micro-sessions with calm focus.
          </p>
        </div>

        <div className="glass-panel border border-slate-800 rounded-3xl p-5 shadow-xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Active Habit Streak</span>
            <span className="text-[10px] bg-amber-950 text-amber-400 border border-amber-800 px-2 py-0.5 rounded-full font-bold">
              Consistent
            </span>
          </div>
          <p className="text-2xl font-black text-amber-400">{activeStudent.streak} Days 🔥</p>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Building steady learning habits day by day.
          </p>
        </div>
      </div>

      {/* Main Grid: Recommended Home Support Activities & Parent-Teacher Channel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Actionable Real-World Home Support Activities */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
                <Lightbulb className="w-4 h-4" />
                <span>{t.parent.homeActivities}</span>
              </div>
              <h2 className="text-lg font-bold text-white">Fun Everyday Learning Moments at Home</h2>
              <p className="text-xs text-slate-400">
                Low-pressure real-world activities to reinforce classroom concepts without anxiety.
              </p>
            </div>

            {/* Activity Selector Pills */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {parentHomeActivities.map((act) => (
                <button
                  key={act.id}
                  onClick={() => setSelectedActivity(act)}
                  className={`px-3.5 py-2 rounded-xl border text-xs font-semibold shrink-0 transition-all ${
                    selectedActivity.id === act.id
                      ? 'bg-amber-500/20 border-amber-500 text-amber-200 shadow-md font-bold'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {act.title}
                </button>
              ))}
            </div>

            {/* Active Activity Details */}
            <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="text-base font-bold text-white">{selectedActivity.title}</h3>
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <span className="bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 font-mono">
                    ⏱️ {selectedActivity.timeRequired}
                  </span>
                  <span className="bg-indigo-950 text-indigo-300 px-2.5 py-1 rounded-lg border border-indigo-800 font-semibold">
                    {selectedActivity.skill}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <p className="text-slate-300 leading-relaxed">
                  <strong className="text-white">How to Play:</strong> {selectedActivity.description}
                </p>
                <div className="p-3 bg-amber-950/30 border border-amber-800/50 rounded-xl text-amber-200">
                  <strong className="text-amber-400">Conversation Starter:</strong> {selectedActivity.dialoguePrompt}
                </div>
                <p className="text-[11px] text-slate-400">
                  <strong className="text-slate-300">Why it helps:</strong> {selectedActivity.benefit}
                </p>
              </div>
            </div>
          </div>

          {/* Weekly Growth Trend Chart */}
          <div className="glass-panel border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>Weekly Learning Consistency</span>
            </h3>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activeStudent.metricsHistory || []}>
                  <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
                  <Tooltip contentStyle={{ backgroundColor: '#090d16', borderColor: '#334155', borderRadius: '12px' }} />
                  <Area type="monotone" dataKey="accuracy" stroke="#10b981" strokeWidth={2} fill="#10b98120" name="Accuracy %" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column: Direct Parent-to-Teacher Channel */}
        <div className="space-y-6">
          <div className="glass-panel border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <MessageSquare className="w-4 h-4" />
              <span>Parent-Teacher Channel</span>
            </div>
            <p className="text-xs text-slate-400">
              Share observations or ask questions directly to Dr. Sen.
            </p>

            {messageSent && (
              <div className="p-3 bg-emerald-950/80 border border-emerald-800 rounded-xl text-xs text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Message sent to classroom teacher!</span>
              </div>
            )}

            <form onSubmit={handleSendMessage} className="space-y-3">
              <textarea
                rows={4}
                value={parentMessage}
                onChange={(e) => setParentMessage(e.target.value)}
                placeholder="e.g. Aman enjoyed the kitchen fraction slicing activity this evening..."
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-3.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500 resize-none"
              />
              <button
                type="submit"
                disabled={!parentMessage.trim()}
                className="w-full py-3 bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-amber-600/30 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Note to Teacher</span>
              </button>
            </form>

            {/* Recent Teacher Notes for Parents */}
            <div className="pt-2 space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Recent Teacher Updates
              </h4>
              <div className="space-y-2">
                {activeStudent.notes?.map((n) => (
                  <div key={n.id} className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 text-xs space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-indigo-300">{n.author}</span>
                      <span className="text-slate-500">{n.date}</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">{n.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
