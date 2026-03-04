

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Login from './components/Login';
import DashboardLayout from './components/DashboardLayout';
import Home from './components/Home';
import UserManagement from './components/admin/UserManagement';
import ScheduleManagement from './components/admin/ScheduleManagement';
import MyClasses from './components/teacher/MyClasses';
import Attendance from './components/teacher/Attendance';
import GradeEntry from './components/teacher/GradeEntry';
import ResourceUpload from './components/teacher/ResourceUpload';
import Schedule from './components/Schedule';
import Grades from './components/Grades';
import Finance from './components/Finance';
import CourseRegistration from './components/student/CourseRegistration';
import Profile from './components/Profile';
import { User, UserRole } from './types';
import { mockUsers } from './mockData';

export type Module = 
  | 'home' 
  | 'users' 
  | 'schedule-mgmt'
  | 'classes' 
  | 'attendance' 
  | 'grade-entry' 
  | 'resources' 
  | 'schedule' 
  | 'grades' 
  | 'finance' 
  | 'course-registration'
  | 'profile';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeModule, setActiveModule] = useState<Module>('home');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (username: string) => {
    // Simple mock login logic
    const foundUser = mockUsers.find(u => u.username === username) || mockUsers[2]; // Default to student if not found
    setUser(foundUser);
    setActiveModule('home');
  };

  const handleLogout = () => {
    setUser(null);
    setActiveModule('home');
  };

  const switchRole = (role: UserRole) => {
    const foundUser = mockUsers.find(u => u.role === role);
    if (foundUser) {
      setUser(foundUser);
      setActiveModule('home');
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-bg-main">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium">Đang tải hệ thống...</p>
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {!user ? (
        <motion.div
          key="login"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Login onLogin={handleLogin} />
        </motion.div>
      ) : (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="h-screen"
        >
            <DashboardLayout 
              user={user}
              activeModule={activeModule} 
              setActiveModule={setActiveModule}
              onLogout={handleLogout}
              onSwitchRole={switchRole}
            >
              {activeModule === 'home' && <Home user={user} />}
              {activeModule === 'users' && <UserManagement />}
              {activeModule === 'schedule-mgmt' && <ScheduleManagement />}
              {activeModule === 'classes' && <MyClasses teacherId={user.id} />}
              {activeModule === 'attendance' && <Attendance teacherId={user.id} />}
              {activeModule === 'grade-entry' && <GradeEntry teacherId={user.id} />}
              {activeModule === 'resources' && <ResourceUpload teacherId={user.id} />}
              {activeModule === 'schedule' && <Schedule />}
              {activeModule === 'grades' && <Grades />}
              {activeModule === 'finance' && <Finance />}
              {activeModule === 'course-registration' && <CourseRegistration studentId={user.id} />}
              {activeModule === 'profile' && <Profile user={user} />}
            </DashboardLayout>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
