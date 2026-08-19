import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ currentTab, setCurrentTab, openSettings, openSearch }) {
  const { darkMode, toggleDarkMode } = useTheme();
  const { user, logout } = useAuth();
  const [navigateOpen, setNavigateOpen] = useState(true);
  const [modulesOpen, setModulesOpen] = useState(true);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('English');

  const navItemsMain = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-th-large', badge: null },
    { id: 'employees', label: 'Employees & Org', icon: 'fas fa-users', badge: '148' },
    { id: 'attendance', label: 'Attendance & Time', icon: 'fas fa-clock', badge: null },
    { id: 'leaves', label: 'Leave Management', icon: 'fas fa-calendar-alt', badge: '6' },
  ];

  const navItemsModules = [
    { id: 'payroll', label: 'Payroll & Payslips', icon: 'fas fa-file-invoice-dollar', badge: null },
    { id: 'performance', label: 'Performance & Goals', icon: 'fas fa-bullseye', badge: null },
    { id: 'recruitment', label: 'Recruitment', icon: 'fas fa-briefcase', badge: '9' },
    { id: 'announcements', label: 'Announcements', icon: 'fas fa-bullhorn', badge: '3' },
    { id: 'companies', label: 'Companies & Depts', icon: 'fas fa-building', badge: null },
    { id: 'audit', label: 'Audit Logs', icon: 'fas fa-shield-alt', badge: null },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col justify-between h-full flex-shrink-0 relative z-20 shadow-sm select-none">
      <div className="flex flex-col h-full overflow-hidden">
        {/* App Header */}
        <div className="p-4 flex items-center justify-between border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center space-x-2.5">
            <div className="w-7 h-7 bg-gray-900 dark:bg-gray-100 rounded-md flex items-center justify-center shadow-xs">
              <span className="text-white dark:text-gray-900 text-xs font-bold">RH</span>
            </div>
            <div>
              <span className="font-bold text-sm text-gray-900 dark:text-white block leading-tight">RH System</span>
              <span className="text-[10px] text-gray-400 font-medium">Enterprise Suite</span>
            </div>
          </div>
          <div className="flex items-center space-x-1.5 text-gray-400">
            <button 
              onClick={openSearch} 
              className="p-1 hover:text-gray-600 dark:hover:text-gray-200 rounded transition-colors"
              title="Global Search (⌘K)"
            >
              <i className="fas fa-search text-xs"></i>
            </button>
            <button 
              onClick={openSettings} 
              className="p-1 hover:text-gray-600 dark:hover:text-gray-200 rounded transition-colors"
              title="Settings"
            >
              <i className="fas fa-cog text-xs"></i>
            </button>
          </div>
        </div>

        {/* Navigation Scroll Area */}
        <div className="flex-1 overflow-y-auto sidebar-scroll p-3 space-y-5">
          {/* Navigate Group */}
          <div>
            <div 
              onClick={() => setNavigateOpen(!navigateOpen)}
              className="text-[11px] font-semibold tracking-wider text-gray-400 dark:text-gray-500 uppercase mb-2 px-2 flex justify-between items-center cursor-pointer hover:text-gray-600"
            >
              <span>Main Menu</span>
              <i className={`fas fa-chevron-${navigateOpen ? 'up' : 'down'} text-[9px]`}></i>
            </div>
            {navigateOpen && (
              <ul className="space-y-0.5 text-sm">
                {navItemsMain.map((item) => {
                  const active = currentTab === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => setCurrentTab(item.id)}
                        className={`w-full flex items-center justify-between px-2.5 py-2 rounded-md text-sm font-medium transition-all ${
                          active
                            ? 'bg-gray-900 text-white shadow-xs dark:bg-gray-100 dark:text-gray-900'
                            : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/60 hover:text-gray-900'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <i className={`${item.icon} w-4 text-center ${active ? (darkMode ? 'text-gray-900' : 'text-white') : 'text-gray-400'}`}></i>
                          <span>{item.label}</span>
                        </div>
                        {item.badge ? (
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                            active 
                              ? 'bg-white/20 text-white dark:bg-gray-900/20 dark:text-gray-900' 
                              : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                          }`}>
                            {item.badge}
                          </span>
                        ) : (
                          <i className={`fas fa-chevron-right text-[9px] ${active ? 'opacity-80' : 'opacity-0'}`}></i>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* HR Modules Group */}
          <div>
            <div 
              onClick={() => setModulesOpen(!modulesOpen)}
              className="text-[11px] font-semibold tracking-wider text-gray-400 dark:text-gray-500 uppercase mb-2 px-2 flex justify-between items-center cursor-pointer hover:text-gray-600"
            >
              <span>HR Modules</span>
              <i className={`fas fa-chevron-${modulesOpen ? 'up' : 'down'} text-[9px]`}></i>
            </div>
            {modulesOpen && (
              <ul className="space-y-0.5 text-sm">
                {navItemsModules.map((item) => {
                  const active = currentTab === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => setCurrentTab(item.id)}
                        className={`w-full flex items-center justify-between px-2.5 py-2 rounded-md text-sm font-medium transition-all ${
                          active
                            ? 'bg-gray-900 text-white shadow-xs dark:bg-gray-100 dark:text-gray-900'
                            : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/60 hover:text-gray-900'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <i className={`${item.icon} w-4 text-center ${active ? (darkMode ? 'text-gray-900' : 'text-white') : 'text-gray-400'}`}></i>
                          <span>{item.label}</span>
                        </div>
                        {item.badge && (
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                            active 
                              ? 'bg-white/20 text-white dark:bg-gray-900/20 dark:text-gray-900' 
                              : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="p-3 border-t border-gray-100 dark:border-gray-700 space-y-1 text-sm text-gray-600 dark:text-gray-300">
          {/* Settings Button */}
          <button 
            onClick={openSettings}
            className="w-full flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs font-medium"
          >
            <div className="flex items-center space-x-3">
              <i className="fas fa-cog w-4 text-center text-gray-400"></i>
              <span>Settings & API</span>
            </div>
            <i className="fas fa-chevron-right text-[9px] text-gray-400"></i>
          </button>

          {/* Language Switcher */}
          <div className="relative">
            <button 
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="w-full flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs font-medium"
            >
              <div className="flex items-center space-x-3">
                <i className="fas fa-globe w-4 text-center text-gray-400"></i>
                <span>Language ({currentLang})</span>
              </div>
              <i className="fas fa-chevron-right text-[9px] text-gray-400"></i>
            </button>
            {langMenuOpen && (
              <div className="absolute bottom-8 left-2 right-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg py-1 z-30 text-xs">
                {['English', 'Français', 'Español'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => { setCurrentLang(lang); setLangMenuOpen(false); }}
                    className="w-full text-left px-3 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 flex justify-between items-center"
                  >
                    <span>{lang}</span>
                    {currentLang === lang && <i className="fas fa-check text-green-500 text-[10px]"></i>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Night Mode Switcher */}
          <div 
            onClick={toggleDarkMode}
            className="flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer text-xs font-medium"
          >
            <div className="flex items-center space-x-3">
              <i className={`fas ${darkMode ? 'fa-sun text-amber-400' : 'fa-moon text-gray-400'} w-4 text-center`}></i>
              <span className="text-gray-700 dark:text-gray-200">{darkMode ? 'Light Mode' : 'Night Mode'}</span>
            </div>
            <div className={`w-8 h-4 rounded-full relative transition-colors duration-200 ${darkMode ? 'bg-indigo-600' : 'bg-gray-300'}`}>
              <div className={`w-3 h-3 bg-white rounded-full absolute top-0.5 transition-transform duration-200 shadow-xs ${darkMode ? 'translate-x-4' : 'translate-x-0.5'}`}></div>
            </div>
          </div>

          {/* User Profile Card */}
          <div className="relative mt-2 pt-2 border-t border-gray-100 dark:border-gray-700">
            <div 
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors"
            >
              <div className="flex items-center space-x-2.5 overflow-hidden">
                <img 
                  alt={user?.name || 'User'} 
                  className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-600 object-cover flex-shrink-0" 
                  src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                />
                <div className="truncate">
                  <div className="text-xs font-semibold text-gray-900 dark:text-white truncate">{user?.name || 'John Smith'}</div>
                  <div className="text-[10px] text-gray-500 dark:text-gray-400 truncate">{user?.email || 'john.smith@gmail.com'}</div>
                </div>
              </div>
              <i className={`fas fa-chevron-${userMenuOpen ? 'down' : 'up'} text-[9px] text-gray-400 ml-1`}></i>
            </div>

            {userMenuOpen && (
              <div className="absolute bottom-12 left-0 right-0 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl p-1.5 z-40 text-xs">
                <div className="px-2 py-1.5 border-b border-gray-100 dark:border-gray-700 mb-1">
                  <div className="font-bold text-gray-900 dark:text-white">{user?.name}</div>
                  <div className="text-[10px] text-indigo-600 dark:text-indigo-400 font-medium">{user?.role || 'HR Manager'}</div>
                </div>
                <button 
                  onClick={() => { openSettings(); setUserMenuOpen(false); }}
                  className="w-full text-left px-2 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded flex items-center space-x-2"
                >
                  <i className="fas fa-user-cog w-4 text-center text-gray-400"></i>
                  <span>Account Settings</span>
                </button>
                <button 
                  onClick={logout}
                  className="w-full text-left px-2 py-1.5 hover:bg-red-50 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 rounded flex items-center space-x-2 mt-1"
                >
                  <i className="fas fa-sign-out-alt w-4 text-center"></i>
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
