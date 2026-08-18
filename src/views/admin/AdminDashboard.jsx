import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { MetricCard } from '../../components/common/MetricCard';
import { 
  Shield, 
  TrendingUp, 
  Award, 
  Users, 
  Layers, 
  FileText, 
  Printer, 
  CheckCircle2, 
  Sparkles,
  BarChart2,
  PieChart as PieIcon
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

export const AdminDashboard = () => {
  const { lang, t } = useLanguage();

  const cohortData = [
    { grade: 'Grade 5', total: 120, onTrack: 94, support: 26, successRate: 82 },
    { grade: 'Grade 6', total: 140, onTrack: 108, support: 32, successRate: 78 },
    { grade: 'Grade 7', total: 135, onTrack: 104, support: 31, successRate: 76 },
    { grade: 'Grade 8', total: 125, onTrack: 102, support: 23, successRate: 84 }
  ];

  const monthlyInterventionTrends = [
    { month: 'Apr', initialSignals: 45, resolved: 32 },
    { month: 'May', initialSignals: 42, resolved: 35 },
    { month: 'Jun', initialSignals: 38, resolved: 33 },
    { month: 'Jul', initialSignals: 36, resolved: 31 },
    { month: 'Aug', initialSignals: 28, resolved: 24 }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn py-2">
      {/* Header Banner */}
      <div className="glass-panel border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-3 bg-gradient-to-r from-purple-950/40 via-slate-900/90 to-slate-900/90 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-800 text-purple-300 text-xs font-semibold">
            <Shield className="w-3.5 h-3.5" />
            <span>School-Wide Governance & Early Warning System</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">{t.admin.title}</h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            {t.admin.subtitle}
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-purple-600/30 transition-all self-start sm:self-auto"
        >
          <Printer className="w-4 h-4" />
          <span>Export Institutional Report</span>
        </button>
      </div>

      {/* 4 Core Institutional Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title={t.admin.successRate}
          value="78.4%"
          subtitle="Students reaching On Track after 7-day plan"
          trend="+5.2% vs last term"
          trendType="positive"
          color="emerald"
          icon={TrendingUp}
        />

        <MetricCard
          title={t.admin.topSubject}
          value="Fractions (Math)"
          subtitle="34% of all detected learning barriers"
          trend="Targeted in 28 classrooms"
          trendType="neutral"
          color="indigo"
          icon={Layers}
        />

        <MetricCard
          title={t.admin.teacherAdoption}
          value="92.6%"
          subtitle="Classroom teachers deploying 7-day scaffolds"
          trend="High educator engagement"
          trendType="positive"
          color="purple"
          icon={Award}
        />

        <MetricCard
          title="Total Students Monitored"
          value="520 Active"
          subtitle="Across 18 Cohort Sections"
          trend="100% diagnostic coverage"
          trendType="positive"
          color="sky"
          icon={Users}
        />
      </div>

      {/* Charts Grid: Cohort Comparisons & Resolution Rates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Cohort Support Breakdown */}
        <div className="glass-panel border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-purple-400" />
                <span>Cohort-Level Support Distribution</span>
              </h3>
              <p className="text-[11px] text-slate-400">Comparison of On Track vs Learning Support required across grades</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cohortData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="grade" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#090d16', borderColor: '#334155', borderRadius: '12px' }} />
                <Bar dataKey="onTrack" fill="#10b981" name="On Track" radius={[6, 6, 0, 0]} />
                <Bar dataKey="support" fill="#f59e0b" name="Support Active" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Early Intervention Resolution Trend */}
        <div className="glass-panel border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span>Intervention Resolution Velocity</span>
              </h3>
              <p className="text-[11px] text-slate-400">Monthly gap signals detected vs successfully resolved within 7 days</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyInterventionTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#090d16', borderColor: '#334155', borderRadius: '12px' }} />
                <Line type="monotone" dataKey="initialSignals" stroke="#f59e0b" strokeWidth={2.5} name="Signals Detected" />
                <Line type="monotone" dataKey="resolved" stroke="#10b981" strokeWidth={2.5} name="Resolved (7-Day)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Institutional Governance Highlights */}
      <div className="glass-panel border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Shield className="w-4 h-4 text-indigo-400" />
          <span>Institutional Quality & Compliance Safeguards</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1.5">
            <p className="font-bold text-white flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Zero Deficit Labeling</span>
            </p>
            <p className="text-slate-400 leading-relaxed">
              Platform audits ensure no permanent stigmatizing terminology appears across any student, teacher, or parent reporting interfaces.
            </p>
          </div>

          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1.5">
            <p className="font-bold text-white flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Teacher Authority Verified</span>
            </p>
            <p className="text-slate-400 leading-relaxed">
              100% of AI-generated remedial sequences require explicit teacher sign-off before being assigned to student workflows.
            </p>
          </div>

          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1.5">
            <p className="font-bold text-white flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Privacy & FERPA Standard</span>
            </p>
            <p className="text-slate-400 leading-relaxed">
              All learning metrics and observational logs remain safely localized within the school network partition.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
