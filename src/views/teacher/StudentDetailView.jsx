import React, { useState } from 'react';
import { useLearning } from '../../context/LearningStateContext';
import { useLanguage } from '../../context/LanguageContext';
import { 
  ArrowLeft, 
  Brain, 
  Sparkles, 
  Calendar, 
  Plus, 
  Save, 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Edit3, 
  FileText, 
  Printer 
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

export const StudentDetailView = ({ onBack }) => {
  const { activeStudent, updateStudentMetrics, assignTeacherIntervention, addTeacherNote } = useLearning();
  const { lang, t } = useLanguage();

  const [newNoteText, setNewNoteText] = useState("");
  const [editingPlan, setEditingPlan] = useState(false);
  const [customTopic, setCustomTopic] = useState(activeStudent.remedialPlan?.topic || "Fractions & Unit Equivalence");
  const [showSavedToast, setShowSavedToast] = useState(false);

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    addTeacherNote(activeStudent.id, newNoteText);
    setNewNoteText("");
    setShowSavedToast(true);
    setTimeout(() => setShowSavedToast(false), 3000);
  };

  const handleSavePlan = () => {
    assignTeacherIntervention(activeStudent.id, { topic: customTopic });
    setEditingPlan(false);
    setShowSavedToast(true);
    setTimeout(() => setShowSavedToast(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn py-2">
      {/* Top Nav Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Teacher Radar</span>
        </button>

        <button
          onClick={() => window.print()}
          className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-1.5 transition-colors"
        >
          <Printer className="w-4 h-4 text-indigo-400" />
          <span>Print Student Profile</span>
        </button>
      </div>

      {showSavedToast && (
        <div className="p-3 bg-emerald-950/80 border border-emerald-800 rounded-2xl text-xs text-emerald-300 flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Updates saved successfully to student record.</span>
        </div>
      )}

      {/* Student Profile Card */}
      <div className="glass-panel border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-3xl bg-indigo-600/30 border border-indigo-500/50 flex items-center justify-center font-black text-2xl text-indigo-300">
              {activeStudent.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-white">{activeStudent.name}</h1>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 font-semibold">
                  {activeStudent.grade} • Sec {activeStudent.section}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Student ID: <span className="font-mono text-slate-300">{activeStudent.id}</span> &bull; Preferred Language: <span className="uppercase text-indigo-300 font-semibold">{activeStudent.preferredLanguage}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-right">
              <p className="text-[10px] text-slate-400 font-medium">Learning Progress Score</p>
              <p className="text-xl font-black text-white">{activeStudent.progressScore}%</p>
            </div>
            <span className={`text-xs font-bold px-3 py-1.5 rounded-full border ${
              activeStudent.status === 'On Track' ? 'bg-emerald-950 text-emerald-400 border-emerald-800' :
              activeStudent.status === 'Priority Support' ? 'bg-rose-950 text-rose-400 border-rose-800' :
              'bg-amber-950 text-amber-400 border-amber-800'
            }`}>
              {activeStudent.status}
            </span>
          </div>
        </div>

        {/* 4 Cognitive Sub-Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
            <p className="text-[10px] text-slate-400">Accuracy Rate</p>
            <p className="text-lg font-bold text-white mt-0.5">{activeStudent.metrics.accuracy}%</p>
          </div>
          <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
            <p className="text-[10px] text-slate-400">Avg Response Time</p>
            <p className="text-lg font-bold text-white mt-0.5">{activeStudent.metrics.avgResponseTimeSec}s</p>
          </div>
          <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
            <p className="text-[10px] text-slate-400">Focus Duration</p>
            <p className="text-lg font-bold text-white mt-0.5">{activeStudent.metrics.focusDurationMin} mins</p>
          </div>
          <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
            <p className="text-[10px] text-slate-400">Retention Score</p>
            <p className="text-lg font-bold text-white mt-0.5">{activeStudent.metrics.retentionScore}%</p>
          </div>
        </div>

        {/* Learning Barriers & Observational Evidence Deep Dive */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>Documented Learning Barriers & Cognitive Evidence</span>
          </h3>

          {activeStudent.gaps && activeStudent.gaps.length > 0 ? (
            <div className="space-y-3">
              {activeStudent.gaps.map((gap) => (
                <div key={gap.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-indigo-300">
                      {gap.subject} &gt; {gap.topic} ({gap.concept})
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-900">
                      {gap.category}
                    </span>
                  </div>

                  <p className="text-slate-300 leading-relaxed">
                    <strong className="text-slate-400">Observational Evidence:</strong> {gap.evidence}
                  </p>

                  <p className="text-emerald-300 leading-relaxed">
                    <strong className="text-slate-400">Recommended Intervention:</strong> {gap.recommendedIntervention}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 bg-emerald-950/20 border border-emerald-800/40 rounded-2xl text-xs text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>No active learning gaps recorded. Student is mastering Grade {activeStudent.grade} standards smoothly!</span>
            </div>
          )}
        </div>

        {/* 7-Day Remedial Roadmap Customizer */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-400" />
              <span>7-Day Remedial Roadmap Customizer</span>
            </h3>
            <button
              onClick={() => setEditingPlan(!editingPlan)}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{editingPlan ? "Cancel Edit" : "Customize Roadmap"}</span>
            </button>
          </div>

          {editingPlan ? (
            <div className="bg-slate-950 p-4 rounded-2xl border border-indigo-900/60 space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Target Topic / Skill Focus</label>
                <input
                  type="text"
                  value={customTopic}
                  onChange={(e) => setCustomTopic(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setEditingPlan(false)}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 text-slate-400 text-xs"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSavePlan}
                  className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Custom Plan</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {activeStudent.remedialPlan?.schedule.map((item) => (
                <div 
                  key={item.day}
                  className={`p-3 rounded-2xl border text-xs flex items-center justify-between ${
                    item.status === 'completed' ? 'bg-emerald-950/20 border-emerald-800/40 text-emerald-300' :
                    item.status === 'in-progress' ? 'bg-indigo-950/40 border-indigo-700 text-white' :
                    'bg-slate-950/60 border-slate-800 text-slate-500'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-bold">Day {item.day}</span>
                    <span>{item.title}</span>
                  </div>
                  <span className="text-[10px] uppercase font-semibold">{item.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Teacher Notes & Parent Collaboration Log */}
        <div className="space-y-4 pt-2">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>Pedagogical Observations & Home Collaboration Notes</span>
          </h3>

          <form onSubmit={handleAddNote} className="flex gap-2">
            <input
              type="text"
              placeholder="Add observation note (visible to parents & school specialists)..."
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-2xl px-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={!newNoteText.trim()}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 rounded-2xl text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Note</span>
            </button>
          </form>

          <div className="space-y-2">
            {activeStudent.notes?.map((n) => (
              <div key={n.id} className="p-3.5 bg-slate-950/60 rounded-2xl border border-slate-800 text-xs space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-slate-300">{n.author} ({n.role})</span>
                  <span className="text-slate-500">{n.date}</span>
                </div>
                <p className="text-slate-300 leading-relaxed">{n.text}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
