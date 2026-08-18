import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useLearning } from '../context/LearningStateContext';
import { 
  Sparkles, 
  Brain, 
  GraduationCap, 
  UserCheck, 
  Users, 
  Shield, 
  ArrowRight, 
  CheckCircle2, 
  Compass, 
  Zap, 
  Layers, 
  HeartHandshake, 
  FileText,
  Activity,
  Award
} from 'lucide-react';

export const PublicLanding = () => {
  const { switchRole, setIsLandingOpen } = useAuth();
  const { lang, t } = useLanguage();
  const { setDiagnosticActive } = useLearning();

  const corePillars = [
    {
      icon: HeartHandshake,
      title: "Strict Positive Framing",
      desc: "Replaces deficit labels with constructive, forward-looking markers like 'Needs Practice' & 'Learning Support Active'.",
      color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
    },
    {
      icon: Activity,
      title: "Educational Progress vs. IQ",
      desc: "Explicitly decouples mastery progression from static intelligence tests or arbitrary cognitive ceilings.",
      color: "text-indigo-400 border-indigo-500/30 bg-indigo-500/10"
    },
    {
      icon: FileText,
      title: "Observational Evidence First",
      desc: "Every learning gap highlights real student assessment proof (e.g. 42% denominator confusion) before suggesting interventions.",
      color: "text-amber-400 border-amber-500/30 bg-amber-500/10"
    },
    {
      icon: UserCheck,
      title: "Human-in-the-Loop Authority",
      desc: "Empowers educators with total veto and custom refinement over all AI-generated 7-day remedial roadmaps.",
      color: "text-purple-400 border-purple-500/30 bg-purple-500/10"
    }
  ];

  return (
    <div className="space-y-16 pb-16 animate-fadeIn">
      {/* Hero Section */}
      <section className="relative pt-12 pb-8 text-center max-w-4xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-700/60 text-indigo-300 text-xs font-semibold shadow-lg shadow-indigo-900/30">
          <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
          <span>Next-Gen Early Intervention & Adaptive Scaffolding</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
          Every Child Can Learn When <br />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-emerald-400 bg-clip-text text-transparent">
            Scaffolding Meets Curiosity.
          </span>
        </h1>

        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          LearnLift AI bridges foundational learning barriers through diagnostic cognitive profiling, 
          multi-sensory visual manipulatives, Socratic AI coaching, and collaborative school-to-home support.
        </p>

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => {
              setIsLandingOpen(false);
              switchRole('student');
            }}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-bold text-sm flex items-center gap-2 shadow-xl shadow-indigo-600/30 transition-all hover:scale-105"
          >
            <GraduationCap className="w-4 h-4" />
            <span>Launch Student Hub</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              setIsLandingOpen(false);
              switchRole('teacher');
            }}
            className="px-6 py-3.5 rounded-2xl bg-slate-900 border border-slate-700 hover:border-emerald-500/60 text-slate-200 font-bold text-sm flex items-center gap-2 transition-all hover:bg-slate-800"
          >
            <UserCheck className="w-4 h-4 text-emerald-400" />
            <span>Explore Teacher Portal</span>
          </button>
        </div>
      </section>

      {/* 4 Interactive Role Portals */}
      <section className="space-y-6">
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-black text-white">Experience All 4 Stakeholder Views</h2>
          <p className="text-xs text-slate-400">Click any role card below to seamlessly test live interactive workflows</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              role: 'student',
              icon: GraduationCap,
              title: "Student Hub",
              badge: "Interactive",
              color: "border-indigo-500/40 hover:border-indigo-400",
              btnBg: "bg-indigo-600 hover:bg-indigo-500",
              features: ["Daily 5-step micro workouts", "Cognitive memory & pattern gym", "Socratic AI hint ladder tutor", "Visual fraction manipulatives"]
            },
            {
              role: 'teacher',
              icon: UserCheck,
              title: "Teacher Portal",
              badge: "Human-in-the-Loop",
              color: "border-emerald-500/40 hover:border-emerald-400",
              btnBg: "bg-emerald-600 hover:bg-emerald-500",
              features: ["Classroom risk radar & filters", "Evidence-grounded gap alerts", "1-Click 7-day plan approval", "AI lesson & tiered worksheet hub"]
            },
            {
              role: 'parent',
              icon: Users,
              title: "Parent Connect",
              badge: "Non-Stigmatizing",
              color: "border-amber-500/40 hover:border-amber-400",
              btnBg: "bg-amber-600 hover:bg-amber-500",
              features: ["Strength-focused progress notes", "Weekly skill growth metrics", "Real-world kitchen math recipes", "Direct teacher message notes"]
            },
            {
              role: 'admin',
              icon: Shield,
              title: "School Admin",
              badge: "Institutional",
              color: "border-purple-500/40 hover:border-purple-400",
              btnBg: "bg-purple-600 hover:bg-purple-500",
              features: ["Cohort support distribution", "78.4% remedial success metrics", "Teacher adoption monitoring", "Printable governance summaries"]
            }
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.role}
                className={`glass-panel rounded-3xl p-6 border ${card.color} flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] shadow-xl group`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-indigo-400 group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                      {card.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">{card.title}</h3>
                    <ul className="mt-3 space-y-2 text-xs text-slate-300">
                      {card.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsLandingOpen(false);
                    switchRole(card.role);
                  }}
                  className={`mt-6 w-full py-2.5 rounded-xl ${card.btnBg} text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition-all`}
                >
                  <span>Launch {card.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pedagogical Guardrails Section */}
      <section className="glass-panel rounded-3xl p-8 border border-slate-800 space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <h2 className="text-xl sm:text-2xl font-black text-white">4 Core Pedagogical Guardrails</h2>
          <p className="text-xs text-slate-400">Engineered to support students without stigma or cognitive ceiling labels</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {corePillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div key={idx} className="bg-slate-950/70 p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className={`p-3 rounded-xl border w-fit ${p.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-white">{p.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
