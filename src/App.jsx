import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import SearchModal from './components/SearchModal';
import SettingsModal from './components/SettingsModal';

import LoginView from './views/LoginView';
import DashboardView from './views/DashboardView';
import EmployeesView from './views/EmployeesView';
import AttendanceView from './views/AttendanceView';
import LeaveView from './views/LeaveView';
import PayrollView from './views/PayrollView';
import PerformanceView from './views/PerformanceView';
import RecruitmentView from './views/RecruitmentView';
import AnnouncementsView from './views/AnnouncementsView';
import CompaniesView from './views/CompaniesView';
import AuditLogsView from './views/AuditLogsView';

function AppContent() {
  const { user, isAuthenticated, loading } = useAuth();
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // 1. Loading state
  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-gray-900 border-t-transparent dark:border-gray-100 dark:border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-xs font-semibold text-gray-500">Verifying Security Credentials...</p>
        </div>
      </div>
    );
  }

  // 2. Unauthenticated Protected Route
  if (!isAuthenticated || !user) {
    return <LoginView />;
  }

  // 3. Authenticated App Layout
  const getTabTitle = () => {
    switch (currentTab) {
      case 'dashboard': return 'Sales Dashboard';
      case 'employees': return 'Employees Directory & Org Chart';
      case 'attendance': return 'Attendance & Time Tracking';
      case 'leaves': return 'Leave Management';
      case 'payroll': return 'Payroll & Payslips';
      case 'performance': return 'Performance & OKRs';
      case 'recruitment': return 'Recruitment & Hiring Pipeline';
      case 'announcements': return 'Company Announcements Feed';
      case 'companies': return 'Companies & Departments';
      case 'audit': return 'Security Audit Logs';
      default: return 'HR System';
    }
  };

  const renderMainView = () => {
    switch (currentTab) {
      case 'dashboard':
        return <DashboardView onNavigate={(tab) => setCurrentTab(tab)} openSearch={() => setIsSearchOpen(true)} />;
      case 'employees':
        return <EmployeesView />;
      case 'attendance':
        return <AttendanceView />;
      case 'leaves':
        return <LeaveView />;
      case 'payroll':
        return <PayrollView />;
      case 'performance':
        return <PerformanceView />;
      case 'recruitment':
        return <RecruitmentView />;
      case 'announcements':
        return <AnnouncementsView />;
      case 'companies':
        return <CompaniesView />;
      case 'audit':
        return <AuditLogsView />;
      default:
        return <DashboardView onNavigate={(tab) => setCurrentTab(tab)} openSearch={() => setIsSearchOpen(true)} />;
    }
  };

  return (
    <div className="h-screen w-screen flex overflow-hidden bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 font-sans">
      {/* Left Sidebar inspired by design.html */}
      <Sidebar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        openSettings={() => setIsSettingsOpen(true)}
        openSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-[#fafafa] dark:bg-gray-900">
        <TopBar 
          currentTabTitle={getTabTitle()} 
          openSearch={() => setIsSearchOpen(true)}
          openSettings={() => setIsSettingsOpen(true)}
        />
        
        {renderMainView()}
      </main>

      {/* Global Modals */}
      <SearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
        onSelectTab={(tab) => setCurrentTab(tab)}
      />

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </AuthProvider>
  );
}
