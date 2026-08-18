import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { LearningStateProvider, useLearning } from './context/LearningStateContext';

import { Navbar } from './components/common/Navbar';
import { AITutorModal } from './components/tutor/AITutorModal';

import { PublicLanding } from './views/PublicLanding';
import { StudentDashboard } from './views/student/StudentDashboard';
import { DailyWorkoutView } from './views/student/DailyWorkoutView';
import { DiagnosticOnboarding } from './views/student/DiagnosticOnboarding';

import { TeacherDashboard } from './views/teacher/TeacherDashboard';
import { StudentDetailView } from './views/teacher/StudentDetailView';
import { InnovationHub } from './views/teacher/InnovationHub';

import { ParentDashboard } from './views/parent/ParentDashboard';
import { AdminDashboard } from './views/admin/AdminDashboard';

function MainAppLayout() {
  const { currentRole, activeView, setActiveView, isLandingOpen, setIsLandingOpen } = useAuth();
  const { lang, t } = useLanguage();
  const { activeStudent, setActiveStudentId } = useLearning();

  // Internal view management within roles:
  // Student views: 'dashboard' | 'workout' | 'diagnostic'
  // Teacher views: 'dashboard' | 'student-detail' | 'innovation-hub'
  // Parent views: 'dashboard'
  // Admin views: 'dashboard'
  const [teacherView, setTeacherView] = useState('dashboard');
  const [studentSubView, setStudentSubView] = useState('dashboard');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Universal Top Navigation */}
      <Navbar />

      {/* Main Role Content View */}
      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto w-full">
        {/* If Landing Page is opened explicitly or by logo click */}
        {isLandingOpen ? (
          <PublicLanding />
        ) : (
          <>
            {/* STUDENT ROLE */}
            {currentRole === 'student' && (
              <>
                {studentSubView === 'dashboard' && (
                  <StudentDashboard
                    onStartWorkout={() => setStudentSubView('workout')}
                    onStartDiagnostic={() => setStudentSubView('diagnostic')}
                  />
                )}
                {studentSubView === 'workout' && (
                  <DailyWorkoutView
                    onCompleteWorkout={() => setStudentSubView('dashboard')}
                  />
                )}
                {studentSubView === 'diagnostic' && (
                  <DiagnosticOnboarding
                    onFinish={() => setStudentSubView('dashboard')}
                  />
                )}
              </>
            )}

            {/* TEACHER ROLE */}
            {currentRole === 'teacher' && (
              <>
                {teacherView === 'dashboard' && (
                  <TeacherDashboard
                    onSelectStudent={(std) => {
                      setActiveStudentId(std.id);
                      setTeacherView('student-detail');
                    }}
                    onOpenInnovationHub={() => setTeacherView('innovation-hub')}
                  />
                )}
                {teacherView === 'student-detail' && (
                  <StudentDetailView
                    onBack={() => setTeacherView('dashboard')}
                  />
                )}
                {teacherView === 'innovation-hub' && (
                  <InnovationHub
                    onBack={() => setTeacherView('dashboard')}
                  />
                )}
              </>
            )}

            {/* PARENT ROLE */}
            {currentRole === 'parent' && (
              <ParentDashboard />
            )}

            {/* ADMIN ROLE */}
            {currentRole === 'admin' && (
              <AdminDashboard />
            )}
          </>
        )}
      </main>

      {/* Global Socratic AI Tutor Modal */}
      <AITutorModal />

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950/80 backdrop-blur py-6 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            &copy; 2026 <strong>LearnLift AI</strong> &bull; Adaptive Learning & Early Intervention Architecture
          </p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Evidence-Based Scaffolding</span>
            <span>&bull;</span>
            <span>Zero Deficit Labeling</span>
            <span>&bull;</span>
            <span>Human-in-the-Loop</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <LearningStateProvider>
          <MainAppLayout />
        </LearningStateProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
