import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialStudents, diagnosticQuestions, pedagogicalTemplates } from '../data/mockDatabase';

const LearningStateContext = createContext();

export const LearningStateProvider = ({ children }) => {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem('learnlift_students_v2');
      return saved ? JSON.parse(saved) : initialStudents;
    } catch (e) {
      console.error("Failed to load students from localStorage", e);
      return initialStudents;
    }
  });

  const [activeStudentId, setActiveStudentId] = useState(() => {
    return localStorage.getItem('learnlift_active_student_id') || "std-001";
  });

  const [isAITutorOpen, setIsAITutorOpen] = useState(false);
  const [aiTutorInitialPrompt, setAiTutorInitialPrompt] = useState("");
  const [diagnosticActive, setDiagnosticActive] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('learnlift_students_v2', JSON.stringify(students));
    } catch (e) {
      console.error("Failed to save students to localStorage", e);
    }
  }, [students]);

  useEffect(() => {
    localStorage.setItem('learnlift_active_student_id', activeStudentId);
  }, [activeStudentId]);

  const activeStudent = students.find(s => s.id === activeStudentId) || students[0];

  const updateStudentMetrics = (studentId, metricUpdates, xpEarned = 30) => {
    setStudents(prev => prev.map(s => {
      if (s.id !== studentId) return s;
      const updatedMetrics = { ...s.metrics, ...metricUpdates };
      const newScore = Math.min(100, Math.round(s.progressScore + (xpEarned > 0 ? 1 : 0)));
      const newXp = (s.xp || 1000) + xpEarned;
      const todayStr = new Date().toLocaleDateString('en-US', { weekday: 'short' });
      
      const newHistory = [...(s.metricsHistory || [])];
      if (newHistory.length > 0 && newHistory[newHistory.length - 1].date === todayStr) {
        newHistory[newHistory.length - 1] = {
          ...newHistory[newHistory.length - 1],
          accuracy: updatedMetrics.accuracy ?? newHistory[newHistory.length - 1].accuracy,
          focus: updatedMetrics.focusDurationMin ?? newHistory[newHistory.length - 1].focus,
          retention: updatedMetrics.retentionScore ?? newHistory[newHistory.length - 1].retention
        };
      } else {
        newHistory.push({
          date: todayStr,
          accuracy: updatedMetrics.accuracy || s.metrics.accuracy,
          focus: updatedMetrics.focusDurationMin || s.metrics.focusDurationMin,
          retention: updatedMetrics.retentionScore || s.metrics.retentionScore
        });
        if (newHistory.length > 7) newHistory.shift();
      }

      return {
        ...s,
        metrics: updatedMetrics,
        progressScore: newScore,
        xp: newXp,
        metricsHistory: newHistory
      };
    }));
  };

  const assignTeacherIntervention = (studentId, gapData, customSchedule = null) => {
    setStudents(prev => prev.map(s => {
      if (s.id !== studentId) return s;
      const schedule = customSchedule || [
        { day: 1, title: `Prerequisite Fundamentals: ${gapData.topic}`, status: "in-progress", date: "Day 1" },
        { day: 2, title: `Visual Model Exploration & Concept Framing`, status: "pending", date: "Day 2" },
        { day: 3, title: `Worked Example Socratic Walkthrough`, status: "pending", date: "Day 3" },
        { day: 4, title: `Guided Practice with Hint Ladders`, status: "pending", date: "Day 4" },
        { day: 5, title: `Low-Stakes Active Recall & Cognitive Drills`, status: "pending", date: "Day 5" },
        { day: 6, title: `Real-World Application & Peer Problem`, status: "pending", date: "Day 6" },
        { day: 7, title: `Mastery Reassessment & Celebration`, status: "pending", date: "Day 7" }
      ];

      return {
        ...s,
        status: "Intervention Required",
        remedialPlan: {
          active: true,
          topic: gapData.topic || gapData.concept || "Targeted Concept Scaffolding",
          subject: gapData.subject || "General",
          currentDay: 1,
          totalDays: 7,
          schedule
        }
      };
    }));
  };

  const completeWorkoutDay = (studentId, dayNum) => {
    setStudents(prev => prev.map(s => {
      if (s.id !== studentId || !s.remedialPlan) return s;
      const updatedSchedule = s.remedialPlan.schedule.map(item => {
        if (item.day === dayNum) {
          return { ...item, status: 'completed' };
        }
        if (item.day === dayNum + 1) {
          return { ...item, status: 'in-progress' };
        }
        return item;
      });

      const nextDay = Math.min(s.remedialPlan.totalDays, dayNum + 1);
      const isAllComplete = updatedSchedule.every(i => i.status === 'completed');

      return {
        ...s,
        streak: (s.streak || 0) + 1,
        xp: (s.xp || 0) + 100,
        progressScore: Math.min(100, (s.progressScore || 60) + 4),
        status: isAllComplete ? "On Track" : s.status,
        remedialPlan: {
          ...s.remedialPlan,
          currentDay: nextDay,
          schedule: updatedSchedule,
          active: !isAllComplete
        }
      };
    }));
  };

  const recordDiagnosticResult = (studentId, responses, detailedGaps) => {
    setStudents(prev => prev.map(s => {
      if (s.id !== studentId) return s;
      
      const total = diagnosticQuestions.length;
      const correctCount = Object.keys(responses).filter(qId => {
        const q = diagnosticQuestions.find(dq => dq.id === qId);
        return q && q.correct === responses[qId];
      }).length;

      const accuracy = Math.round((correctCount / total) * 100);
      const newProgressScore = Math.max(50, Math.min(95, accuracy));
      
      const newStatus = accuracy >= 80 ? "On Track" : accuracy >= 60 ? "Intervention Required" : "Priority Support";

      const newPlan = detailedGaps.length > 0 ? {
        active: true,
        topic: detailedGaps[0].topic || "Targeted Foundational Growth",
        subject: detailedGaps[0].subject || "Cross-Curricular",
        currentDay: 1,
        totalDays: 7,
        schedule: [
          { day: 1, title: "Foundational Model Exploration", status: "in-progress", date: "Today" },
          { day: 2, title: "Interactive Visual Manipulatives", status: "pending", date: "Day 2" },
          { day: 3, title: "Socratic Step-by-Step Breakdown", status: "pending", date: "Day 3" },
          { day: 4, title: "Guided Scaffolding with Hint Ladders", status: "pending", date: "Day 4" },
          { day: 5, title: "Active Recall & Speed Anchors", status: "pending", date: "Day 5" },
          { day: 6, title: "Real-World Practice Problem", status: "pending", date: "Day 6" },
          { day: 7, title: "Mastery Benchmark & Growth Award", status: "pending", date: "Day 7" }
        ]
      } : null;

      return {
        ...s,
        progressScore: newProgressScore,
        status: newStatus,
        gaps: detailedGaps.length > 0 ? detailedGaps : s.gaps,
        remedialPlan: newPlan || s.remedialPlan,
        metrics: {
          ...s.metrics,
          accuracy,
          retentionScore: Math.round(accuracy * 0.95),
          focusDurationMin: Math.max(10, s.metrics.focusDurationMin)
        },
        xp: (s.xp || 1000) + 150
      };
    }));
  };

  const addTeacherNote = (studentId, noteText, teacherName = "Dr. Ananya Sen") => {
    setStudents(prev => prev.map(s => {
      if (s.id !== studentId) return s;
      const newNote = {
        id: `n-${Date.now()}`,
        author: teacherName,
        role: "Teacher",
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        text: noteText
      };
      return {
        ...s,
        notes: [newNote, ...(s.notes || [])]
      };
    }));
  };

  const resetDatabase = () => {
    setStudents(initialStudents);
    setActiveStudentId("std-001");
    localStorage.removeItem('learnlift_students_v2');
  };

  const openAITutorWithPrompt = (promptText = "") => {
    setAiTutorInitialPrompt(promptText);
    setIsAITutorOpen(true);
  };

  return (
    <LearningStateContext.Provider value={{
      students,
      activeStudent,
      activeStudentId,
      setActiveStudentId,
      updateStudentMetrics,
      assignTeacherIntervention,
      completeWorkoutDay,
      recordDiagnosticResult,
      addTeacherNote,
      resetDatabase,
      isAITutorOpen,
      setIsAITutorOpen,
      aiTutorInitialPrompt,
      openAITutorWithPrompt,
      diagnosticActive,
      setDiagnosticActive,
      diagnosticQuestions,
      pedagogicalTemplates
    }}>
      {children}
    </LearningStateContext.Provider>
  );
};

export const useLearning = () => useContext(LearningStateContext);
