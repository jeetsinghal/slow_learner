import React, { createContext, useContext, useState, useEffect } from 'react';

const usersByRole = {
  student: {
    id: "std-001",
    name: "Aman Sharma",
    role: "student",
    roleLabel: "Student (Grade 6)",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    grade: "Grade 6",
    section: "B"
  },
  teacher: {
    id: "tch-101",
    name: "Dr. Ananya Sen",
    role: "teacher",
    roleLabel: "Lead Mathematics & Science Educator",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    school: "Apex Model Academy",
    assignedCohorts: ["Grade 6-A", "Grade 6-B", "Grade 7-C"]
  },
  parent: {
    id: "prt-201",
    name: "Sunita & Rajesh Sharma",
    role: "parent",
    roleLabel: "Parent of Aman Sharma",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    wardId: "std-001"
  },
  admin: {
    id: "adm-301",
    name: "Principal Rajesh Verma",
    role: "admin",
    roleLabel: "Academic Director & Superintendent",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    school: "Apex Model Academy Network"
  }
};

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentRole, setCurrentRole] = useState(() => {
    return localStorage.getItem('learnlift_role') || 'student';
  });

  const [activeView, setActiveView] = useState(() => {
    return localStorage.getItem('learnlift_view') || 'dashboard';
  });

  const [isLandingOpen, setIsLandingOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('learnlift_role', currentRole);
  }, [currentRole]);

  useEffect(() => {
    localStorage.setItem('learnlift_view', activeView);
  }, [activeView]);

  const switchRole = (role) => {
    setCurrentRole(role);
    setIsLandingOpen(false);
    setActiveView('dashboard');
  };

  const currentUser = usersByRole[currentRole] || usersByRole.student;

  return (
    <AuthContext.Provider value={{
      currentRole,
      switchRole,
      currentUser,
      activeView,
      setActiveView,
      isLandingOpen,
      setIsLandingOpen
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
