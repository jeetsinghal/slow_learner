import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useLearning } from '../../context/LearningStateContext';
import { 
  GraduationCap, 
  UserCheck, 
  Users, 
  Shield, 
  Globe, 
  Bot, 
  RotateCcw, 
  Bell, 
  Sparkles, 
  ClipboardCheck, 
  ChevronDown,
  ExternalLink,
  Flame,
  X
} from 'lucide-react';

export const Navbar = () => {
  const { currentRole, switchRole, activeView, setActiveView, isLandingOpen, setIsLandingOpen } = useAuth();
  const { lang, toggleLanguage, t } = useLanguage();
  const { activeStudent, students, setActiveStudentId, openAITutorWithPrompt, resetDatabase, setDiagnosticActive } = useLearning();
  
  const [showNotifications, setShowNotifications] = useState(false);
  const [showStudentPicker, setShowStudentPicker] = useState(false);

  const notifications = [
    { id: 1, title: "7-Day Remedial Milestone", desc: `${activeStudent.name} completed Day 2 of Fractions module.`, time: "10m ago", read: false, type: "success" },
    { id: 2, title: "Support Signal Detected", desc: "Decimal place value misconception identified in Grade 6-B.", time: "1h ago", read: false, type: "warning" },
    { id: 3, title: "Daily Habit Streak", desc: `${activeStudent.name} is on a ${activeStudent.streak}-day learning streak!`, time: "3h ago", read: true, type: "info" }
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 lg:px-8 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Brand Logo & Tagline */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsLandingOpen(true)}
            className="flex items-center gap-3 group text-left focus:outline-none"
            title="Go to Product Overview"
          >
            <div className="relative">
              <div className="h-10 w-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-emerald-400 flex items-center justify-center font-black text-white shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-300">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-slate-950 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-base lg:text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
                  {t.appName}
                </h1>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-950 text-indigo-400 border border-indigo-800/80 font-mono font-semibold">
                  v2.4
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium hidden sm:block">
                {t.tagline}
              </p>
            </div>
          </button>
        </div>

        {/* Global Role Switcher */}
        <div className="hidden md:flex items-center bg-slate-900/90 p-1 rounded-2xl border border-slate-800 shadow-inner">
          {[
            { id: 'student', label: t.roles.student, icon: GraduationCap, color: 'text-indigo-400' },
            { id: 'teacher', label: t.roles.teacher, icon: UserCheck, color: 'text-emerald-400' },
            { id: 'parent', label: t.roles.parent, icon: Users, color: 'text-amber-400' },
            { id: 'admin', label: t.roles.admin, icon: Shield, color: 'text-purple-400' }
          ].map(role => {
            const Icon = role.icon;
            const isActive = !isLandingOpen && currentRole === role.id;
            return (
              <button
                key={role.id}
                onClick={() => switchRole(role.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  isActive 
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md shadow-indigo-600/30' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : role.color}`} />
                {role.label}
              </button>
            );
          })}
        </div>

        {/* Right Actions: Student Selector, Language, AI Tutor, Notifications */}
        <div className="flex items-center gap-2">
          
          {/* Quick Active Student Selector (useful in Teacher/Parent/Student modes) */}
          <div className="relative">
            <button
              onClick={() => setShowStudentPicker(!showStudentPicker)}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300 hover:border-slate-700 transition-colors"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="truncate max-w-[110px]">{activeStudent.name}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showStudentPicker && (
              <div className="absolute right-0 mt-2 w-64 glass-panel rounded-2xl p-2 shadow-2xl z-50 border border-slate-700 space-y-1">
                <div className="px-3 py-2 border-b border-slate-800 text-[11px] font-semibold text-slate-400 flex items-center justify-between">
                  <span>Switch Active Student</span>
                  <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-indigo-400">
                    {students.length} Enrolled
                  </span>
                </div>
                <div className="max-h-60 overflow-y-auto space-y-1 py-1">
                  {students.map(std => (
                    <button
                      key={std.id}
                      onClick={() => {
                        setActiveStudentId(std.id);
                        setShowStudentPicker(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                        std.id === activeStudent.id 
                          ? 'bg-indigo-600/20 border border-indigo-500/40 text-indigo-300 font-semibold' 
                          : 'text-slate-300 hover:bg-slate-800/80'
                      }`}
                    >
                      <div>
                        <p className="font-medium text-slate-200">{std.name}</p>
                        <p className="text-[10px] text-slate-500">{std.grade} • Sec {std.section}</p>
                      </div>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        std.status === 'On Track' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                        std.status === 'Priority Support' ? 'bg-rose-950 text-rose-400 border border-rose-800' :
                        'bg-amber-950 text-amber-400 border border-amber-800'
                      }`}>
                        {std.progressScore}%
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Socratic AI Tutor Trigger */}
          <button
            onClick={() => openAITutorWithPrompt("Hi! I'd like help understanding how to break down a fraction problem.")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600/20 to-purple-600/20 hover:from-indigo-600/30 hover:to-purple-600/30 border border-indigo-500/40 text-indigo-300 text-xs font-semibold shadow-sm transition-all hover:scale-105 active:scale-95"
            title="Open Socratic AI Tutor"
          >
            <Bot className="w-4 h-4 text-indigo-400 animate-pulse" />
            <span className="hidden sm:inline">AI Tutor</span>
          </button>

          {/* Language Toggle (EN / HI) */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:border-slate-700 transition-colors"
            title="Toggle English / Hindi"
          >
            <Globe className="w-3.5 h-3.5 text-indigo-400" />
            <span>{lang === 'en' ? 'EN' : 'हिन्दी'}</span>
          </button>

          {/* Notification Center */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700 transition-colors"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-indigo-500 ring-2 ring-slate-950" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 glass-panel rounded-2xl p-4 shadow-2xl z-50 border border-slate-700">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5 text-indigo-400" /> Notifications
                  </h3>
                  <button 
                    onClick={() => setShowNotifications(false)}
                    className="text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="divide-y divide-slate-800/80 max-h-72 overflow-y-auto">
                  {notifications.map(item => (
                    <div key={item.id} className="py-2.5 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-200">{item.title}</span>
                        <span className="text-[10px] text-slate-500">{item.time}</span>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Reset Demo Data Button */}
          <button
            onClick={() => {
              if (window.confirm("Reset all learning data and student profiles back to default seed?")) {
                resetDatabase();
              }
            }}
            className="hidden lg:flex items-center p-2 rounded-xl bg-slate-900/60 border border-slate-800/80 text-slate-400 hover:text-rose-400 hover:border-rose-900/50 transition-colors"
            title="Reset Mock Demo Database"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Role Switcher Bar */}
      <div className="md:hidden mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-around">
        {[
          { id: 'student', label: 'Student', icon: GraduationCap },
          { id: 'teacher', label: 'Teacher', icon: UserCheck },
          { id: 'parent', label: 'Parent', icon: Users },
          { id: 'admin', label: 'Admin', icon: Shield }
        ].map(role => {
          const Icon = role.icon;
          const isActive = !isLandingOpen && currentRole === role.id;
          return (
            <button
              key={role.id}
              onClick={() => switchRole(role.id)}
              className={`flex flex-col items-center gap-1 py-1 px-3 rounded-lg text-[10px] font-semibold transition-all ${
                isActive ? 'text-indigo-400 font-bold' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{role.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
