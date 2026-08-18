import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  en: {
    appName: "LearnLift AI",
    tagline: "Adaptive Learning & Early Intervention Platform",
    nav: {
      landing: "Overview",
      student: "Student Hub",
      teacher: "Teacher Portal",
      parent: "Parent Connect",
      admin: "School Admin",
      diagnostic: "Diagnostic Test",
      dailyWorkout: "Daily Workout",
      aiTutor: "Socratic AI Tutor",
      switchRole: "Role:",
      language: "Language",
      resetData: "Reset Demo Data"
    },
    roles: {
      student: "Student",
      teacher: "Teacher",
      parent: "Parent",
      admin: "Administrator"
    },
    common: {
      back: "Back",
      next: "Next",
      submit: "Submit",
      completed: "Completed",
      inProgress: "In Progress",
      pending: "Pending",
      accuracy: "Accuracy",
      focus: "Focus Time",
      retention: "Retention",
      streak: "Daily Streak",
      xp: "Total XP",
      days: "Days",
      mins: "mins",
      sec: "sec",
      saveChanges: "Save Changes",
      cancel: "Cancel",
      close: "Close",
      explore: "Explore",
      start: "Start Now",
      viewDetails: "View Details",
      learningScore: "Learning Progress Score",
      nonIqNotice: "Educational progress indicator (not IQ or cognitive ceiling)"
    },
    student: {
      welcome: "Welcome back",
      dailyGoal: "Daily Learning Workout",
      dailyGoalSubtitle: "Personalized 5-step micro-session tailored to your unique learning path",
      startWorkout: "Start Today's Workout",
      continueWorkout: "Continue Workout",
      journeyTitle: "7-Day Targeted Support Journey",
      gamesTitle: "Brain Gym & Cognitive Warmups",
      progressChartTitle: "Mastery & Focus Growth Trend",
      badgesTitle: "Mastery Badges & Milestones"
    },
    teacher: {
      title: "Classroom Learning Support Radar",
      subtitle: "Human-in-the-Loop Early Intervention & Gap Resolution",
      enrolled: "Total Enrolled",
      onTrack: "On Track",
      interventionNeeded: "Intervention Required",
      prioritySupport: "Priority Support",
      signalsTitle: "Active Learning Support Signals",
      evidence: "Observational Evidence",
      suggestedAction: "Recommended Strategy",
      approvePlan: "Approve 7-Day Plan",
      modifyPlan: "Modify Strategy",
      innovationHub: "Teacher Innovation Hub",
      lessonPlanner: "Differentiated Lesson Planner"
    },
    parent: {
      title: "Weekly Learning Journey",
      subtitle: "Empowering, non-stigmatizing growth insights & home support routines",
      growthTitle: "Skill Growth & Milestone Tracking",
      homeActivities: "Recommended Home Support Activity",
      homeActivitiesSub: "Fun, pressure-free everyday ways to reinforce classroom learning",
      parentNote: "Note to Teacher",
      habits: "Daily Study Habits"
    },
    admin: {
      title: "School-Wide Intervention Effectiveness",
      subtitle: "Aggregated, non-ranking competency indicators across grades and cohorts",
      successRate: "Intervention Success Rate",
      topSubject: "Top Subject Support Need",
      teacherAdoption: "Teacher Plan Adoption",
      cohortDistribution: "Cohort Support Distribution"
    },
    aiTutor: {
      title: "Socratic AI Learning Companion",
      subtitle: "Guiding you step-by-step without giving away direct answers",
      askPlaceholder: "Ask a question or explain where you are stuck...",
      getHint: "Give me a gentle hint",
      breakdown: "Break down into steps",
      visualExample: "Show visual analog"
    }
  },
  hi: {
    appName: "लर्नलिफ्ट एआई",
    tagline: "अनुकूली शिक्षण और प्रारंभिक हस्तक्षेप मंच",
    nav: {
      landing: "अवलोकन",
      student: "छात्र केंद्र",
      teacher: "शिक्षक पोर्टल",
      parent: "अभिभावक कनेक्ट",
      admin: "स्कूल व्यवस्थापक",
      diagnostic: "निदानात्मक परीक्षण",
      dailyWorkout: "दैनिक अभ्यास",
      aiTutor: "सुकराती एआई ट्यूटर",
      switchRole: "भूमिका:",
      language: "भाषा",
      resetData: "डेटा रीसेट करें"
    },
    roles: {
      student: "छात्र",
      teacher: "शिक्षक",
      parent: "अभिभावक",
      admin: "व्यवस्थापक"
    },
    common: {
      back: "पीछे",
      next: "आगे",
      submit: "जमा करें",
      completed: "पूर्ण",
      inProgress: "प्रगति पर",
      pending: "लंबित",
      accuracy: "सटीकता",
      focus: "एकाग्रता समय",
      retention: "स्मरण शक्ति",
      streak: "दैनिक स्ट्रीक",
      xp: "कुल एक्सपी",
      days: "दिन",
      mins: "मिनट",
      sec: "सेकंड",
      saveChanges: "परिवर्तन सहेजें",
      cancel: "रद्द करें",
      close: "बंद करें",
      explore: "खोजें",
      start: "अभी शुरू करें",
      viewDetails: "विवरण देखें",
      learningScore: "सीखने की प्रगति स्कोर",
      nonIqNotice: "शैक्षणिक प्रगति संकेतक (यह आईक्यू या संज्ञानात्मक सीमा नहीं है)"
    },
    student: {
      welcome: "स्वागत है",
      dailyGoal: "दैनिक शिक्षण वर्कआउट",
      dailyGoalSubtitle: "आपकी गति और आवश्यकता के अनुसार तैयार 5-चरणीय सत्र",
      startWorkout: "आज का वर्कआउट शुरू करें",
      continueWorkout: "वर्कआउट जारी रखें",
      journeyTitle: "7-दिवसीय लक्षित सहयोग यात्रा",
      gamesTitle: "संज्ञानात्मक अभ्यास व गेम्स",
      progressChartTitle: "दक्षता और एकाग्रता प्रगति ग्राफ",
      badgesTitle: "उपलब्धियां और बैज"
    },
    teacher: {
      title: "कक्षा शिक्षण सहायता रडार",
      subtitle: "मानव-नियंत्रित प्रारंभिक हस्तक्षेप और समझ के अंतर का समाधान",
      enrolled: "कुल नामांकित",
      onTrack: "सही गति पर",
      interventionNeeded: "हस्तक्षेप आवश्यक",
      prioritySupport: "प्राथमिकता सहायता",
      signalsTitle: "सक्रिय शिक्षण सहायता संकेत",
      evidence: "अवलोकनात्मक साक्ष्य",
      suggestedAction: "अनुशंसित रणनीति",
      approvePlan: "7-दिवसीय योजना स्वीकृत करें",
      modifyPlan: "रणनीति में बदलाव करें",
      innovationHub: "शिक्षक नवाचार केंद्र",
      lessonPlanner: "विभेदित पाठ योजना निर्माता"
    },
    parent: {
      title: "साप्ताहिक सीखने की यात्रा",
      subtitle: "बिना किसी तनाव के बच्चे की प्रगति और घरेलू गतिविधियों की अंतर्दृष्टि",
      growthTitle: "कौशल विकास और उपलब्धियां",
      homeActivities: "अनुशंसित घरेलू सहयोग गतिविधि",
      homeActivitiesSub: "दैनिक जीवन में आसानी से सीखने को मजबूत करने के तरीके",
      parentNote: "शिक्षक को संदेश",
      habits: "दैनिक अध्ययन आदतें"
    },
    admin: {
      title: "विद्यालय स्तरीय सहायता प्रभावशीलता",
      subtitle: "सभी कक्षाओं और वर्गों में समग्र दक्षता संकेतक",
      successRate: "हस्तक्षेप सफलता दर",
      topSubject: "प्रमुख सहायता विषय",
      teacherAdoption: "शिक्षक योजना स्वीकृति",
      cohortDistribution: "कक्षावार सहायता वितरण"
    },
    aiTutor: {
      title: "सुकराती एआई शिक्षण साथी",
      subtitle: "सीधा उत्तर दिए बिना चरण-दर-चरण मार्गदर्शन",
      askPlaceholder: "कोई प्रश्न पूछें या बताएं कि आप कहां अटक रहे हैं...",
      getHint: "मुझे एक संकेत दें",
      breakdown: "चरणों में समझाएं",
      visualExample: "दृश्य उदाहरण दिखाएं"
    }
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('learnlift_lang') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('learnlift_lang', lang);
  }, [lang]);

  const t = translations[lang] || translations.en;

  const toggleLanguage = () => {
    setLang(prev => (prev === 'en' ? 'hi' : 'en'));
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
