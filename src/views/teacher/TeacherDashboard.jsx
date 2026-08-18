import React, { useState } from 'react';
import { useLearning } from '../../context/LearningStateContext';
import { useLanguage } from '../../context/LanguageContext';
import { MetricCard } from '../../components/common/MetricCard';
import { 
  UserCheck, 
  Users, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp, 
  Sparkles, 
  Layers, 
  Lightbulb, 
  Filter, 
  Search, 
  ArrowRight, 
  ChevronRight, 
  Clock, 
  BookOpen,
  Edit,
  Eye,
  FileCheck2
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';

export const TeacherDashboard = ({ onSelectStudent, onOpenInnovationHub }) => {
  const { students, assignTeacherIntervention, setActiveStudentId } = useLearning();
  const { lang, t } = useLanguage();

  const [selectedGrade, setSelectedGrade] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Stats calculation
  const totalEnrolled = students.length;
  const onTrackCount = students.filter(s => s.status === 'On Track').length;
  const interventionCount = students.filter(s => s.status === 'Intervention Required').length;
  const priorityCount = students.filter(s => s.status === 'Priority Support').length;

  const gapDistributionData = [
    { name: 'Fractions / Math', count: 8, fill: '#6366f1' },
    { name: 'Decimals / Place Value', count: 5, fill: '#ec4899' },
    { name: 'Reading Inference', count: 4, fill: '#10b981' },
    { name: 'Subject-Verb Syntax', count: 3, fill: '#f59e0b' },
    { name: 'Memory / Attention', count: 4, fill: '#8b5cf6' }
  ];

  const filteredStudents = students.filter(s => {
    const matchesGrade = selectedGrade === 'all' || s.grade.toLowerCase().includes(selectedGrade.toLowerCase());
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (s.gaps && s.gaps.some(g => g.topic.toLowerCase().includes(searchQuery.toLowerCase())));
    const matchesCategory = selectedCategory === 'all' || 
                            (selectedCategory === 'support' ? s.status !== 'On Track' : s.status === 'On Track');
    return matchesGrade && matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Bar */}
      <div className="glass-panel border border-slate-800 rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-semibold">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Human-in-the-Loop Oversight</span>
          </div>
          <h2 className="text-2xl font-black text-white">{t.teacher.title}</h2>
          <p className="text-xs text-slate-400">{t.teacher.subtitle}</p>
        </div>

        <button
          onClick={onOpenInnovationHub}
          className="px-5 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-2xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-emerald-600/30 transition-all hover:scale-105"
        >
          <Lightbulb className="w-4 h-4" />
          <span>{t.teacher.innovationHub} & Lesson Planner</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 4 Metric Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title={t.teacher.enrolled}
          value={`${totalEnrolled} Students`}
          subtitle="Across Grades 6, 7, and 8"
          trend="100% active"
          trendType="positive"
          color="indigo"
          icon={Users}
        />

        <MetricCard
          title={t.teacher.onTrack}
          value={`${onTrackCount} Students`}
          subtitle="Maintaining mastery thresholds"
          trend={`${Math.round((onTrackCount / totalEnrolled) * 100)}% of cohort`}
          trendType="positive"
          color="emerald"
          icon={CheckCircle}
        />

        <MetricCard
          title={t.teacher.interventionNeeded}
          value={`${interventionCount} Students`}
          subtitle="Structured 7-day scaffolding active"
          trend="3 pending approval"
          trendType="neutral"
          color="amber"
          icon={AlertTriangle}
        />

        <MetricCard
          title={t.teacher.prioritySupport}
          value={`${priorityCount} Students`}
          subtitle="1-on-1 pedagogical review required"
          trend="Requires review"
          trendType="negative"
          color="rose"
          icon={AlertTriangle}
        />
      </div>

      {/* Analytics: Learning Gap Distribution & Risk Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" />
                <span>Classroom Learning Barrier Distribution</span>
              </h3>
              <p className="text-[11px] text-slate-400">Identified conceptual misconceptions grouped by academic subject</p>
            </div>
            <span className="text-[11px] bg-slate-900 border border-slate-800 text-slate-300 px-3 py-1 rounded-full font-semibold">
              Live Aggregate
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gapDistributionData} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
                <XAxis type="number" stroke="#64748b" fontSize={11} />
                <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={11} width={130} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#090d16', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Bar dataKey="count" fill="#6366f1" radius={[0, 8, 8, 0]} name="Students Affected" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pedagogical Intervention Quick Launch */}
        <div className="glass-panel border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <h3 className="font-bold text-white text-sm">Targeted Strategy Library</h3>
          </div>
          <p className="text-xs text-slate-400">Evidence-based scaffolds ready to deploy to individual students or small groups:</p>

          <div className="space-y-2.5">
            {[
              { title: "Visual Bar Fraction Equivalence", tag: "Math • 7-Day Plan", color: "text-indigo-300 border-indigo-800/60 bg-indigo-950/30" },
              { title: "10×10 Multi-Sensory Decimal Grid", tag: "Math • 7-Day Plan", color: "text-pink-300 border-pink-800/60 bg-pink-950/30" },
              { title: "Dual-Coding Syntax Highlighting", tag: "Grammar • 7-Day Plan", color: "text-amber-300 border-amber-800/60 bg-amber-950/30" }
            ].map((strat, idx) => (
              <div 
                key={idx} 
                onClick={onOpenInnovationHub}
                className={`p-3 rounded-2xl border text-xs cursor-pointer hover:border-slate-500 transition-all ${strat.color}`}
              >
                <p className="font-bold text-white">{strat.title}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{strat.tag}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Learning Support Signals Queue (Evidence-Grounded Cards) */}
      <div className="glass-panel border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>{t.teacher.signalsTitle}</span>
            </h3>
            <p className="text-xs text-slate-400">
              Observational evidence attached to each student alert. Teachers retain full authority to confirm or modify.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-500" />
              <input
                type="text"
                placeholder="Search student or gap..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none"
            >
              <option value="all">All Grades</option>
              <option value="grade 6">Grade 6</option>
              <option value="grade 7">Grade 7</option>
              <option value="grade 8">Grade 8</option>
            </select>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="support">Needs Support</option>
              <option value="ontrack">On Track</option>
            </select>
          </div>
        </div>

        {/* Student Cards List */}
        <div className="divide-y divide-slate-800/80">
          {filteredStudents.map((std) => {
            const hasGaps = std.gaps && std.gaps.length > 0;
            const primaryGap = hasGaps ? std.gaps[0] : null;

            return (
              <div key={std.id} className="py-5 space-y-3.5 first:pt-0 last:pb-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center font-bold text-indigo-300 text-sm">
                      {std.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-white">{std.name}</span>
                        <span className="text-[11px] text-slate-400">({std.grade} • Sec {std.section})</span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Accuracy: <strong className="text-slate-300">{std.metrics.accuracy}%</strong> &bull; Focus: <strong className="text-slate-300">{std.metrics.focusDurationMin} min</strong> &bull; Streak: <strong className="text-amber-400">{std.streak}d</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-3 py-1 rounded-full border ${
                      std.status === 'On Track' ? 'bg-emerald-950 text-emerald-400 border-emerald-800' :
                      std.status === 'Priority Support' ? 'bg-rose-950 text-rose-400 border-rose-800' :
                      'bg-amber-950 text-amber-400 border-amber-800'
                    }`}>
                      {std.status}
                    </span>
                    <button
                      onClick={() => {
                        setActiveStudentId(std.id);
                        onSelectStudent(std);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Deep Dive</span>
                    </button>
                  </div>
                </div>

                {/* Evidence & Intervention Block if Gaps Exist */}
                {primaryGap && (
                  <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800/80 text-xs space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-1 text-[11px]">
                      <span className="font-bold text-indigo-300">
                        Focus: {primaryGap.subject} &gt; {primaryGap.topic} ({primaryGap.concept})
                      </span>
                      <span className="text-amber-400 font-semibold bg-amber-950/40 px-2 py-0.5 rounded border border-amber-900">
                        {primaryGap.category}
                      </span>
                    </div>

                    <p className="text-slate-300 leading-relaxed">
                      <strong className="text-slate-400">Observational Evidence:</strong> {primaryGap.evidence}
                    </p>

                    <p className="text-emerald-300 leading-relaxed">
                      <strong className="text-slate-400">Recommended Strategy:</strong> {primaryGap.recommendedIntervention}
                    </p>

                    <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-800/80">
                      <button
                        onClick={() => {
                          assignTeacherIntervention(std.id, primaryGap);
                          alert(`Assigned 7-day customized remedial roadmap to ${std.name}!`);
                        }}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold text-white shadow-md shadow-indigo-600/30 transition-all"
                      >
                        <FileCheck2 className="w-3.5 h-3.5 inline mr-1" />
                        {t.teacher.approvePlan}
                      </button>

                      <button
                        onClick={() => {
                          setActiveStudentId(std.id);
                          onSelectStudent(std);
                        }}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl text-xs font-semibold text-slate-300 transition-colors"
                      >
                        <Edit className="w-3.5 h-3.5 inline mr-1" />
                        {t.teacher.modifyPlan}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
