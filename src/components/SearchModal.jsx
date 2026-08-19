import React, { useState, useEffect } from 'react';

export default function SearchModal({ isOpen, onClose, onSelectTab }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        isOpen ? onClose() : null;
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const searchItems = [
    { title: 'Dashboard & KPI Overview', tab: 'dashboard', category: 'Navigation', icon: 'fas fa-th-large' },
    { title: 'Employee Directory & Org Chart', tab: 'employees', category: 'Navigation', icon: 'fas fa-users' },
    { title: 'Clock In / Clock Out & Attendance', tab: 'attendance', category: 'Navigation', icon: 'fas fa-clock' },
    { title: 'Leave Requests & Approvals', tab: 'leaves', category: 'Navigation', icon: 'fas fa-calendar-alt' },
    { title: 'Payroll Runs & Payslips', tab: 'payroll', category: 'Navigation', icon: 'fas fa-file-invoice-dollar' },
    { title: 'Performance OKRs & Reviews', tab: 'performance', category: 'Navigation', icon: 'fas fa-bullseye' },
    { title: 'Recruitment & Candidates Pipeline', tab: 'recruitment', category: 'Navigation', icon: 'fas fa-briefcase' },
    { title: 'Company Announcements Feed', tab: 'announcements', category: 'Navigation', icon: 'fas fa-bullhorn' },
    { title: 'Companies & Department Structure', tab: 'companies', category: 'Navigation', icon: 'fas fa-building' },
    { title: 'System Audit Logs', tab: 'audit', category: 'Navigation', icon: 'fas fa-shield-alt' },
  ];

  const filtered = searchItems.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-gray-900/50 backdrop-blur-xs p-4">
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl w-full max-w-xl overflow-hidden animate-fade-in">
        <div className="p-3 border-b border-gray-100 dark:border-gray-700 flex items-center space-x-3">
          <i className="fas fa-search text-gray-400 text-sm ml-2"></i>
          <input
            type="text"
            autoFocus
            placeholder="Search employees, modules, requests... (Type to filter)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent border-none focus:outline-none text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400"
          />
          <kbd className="hidden sm:inline-block text-[10px] bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300 px-2 py-0.5 rounded font-mono border border-gray-200 dark:border-gray-600">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 divide-y divide-gray-50 dark:divide-gray-700/50 text-xs">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-gray-400">
              <i className="fas fa-folder-open text-2xl mb-2 block"></i>
              No matching modules found for "{query}"
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  onSelectTab(item.tab);
                  onClose();
                }}
                className="w-full p-2.5 hover:bg-gray-50 dark:hover:bg-gray-700/70 rounded-lg text-left flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 group-hover:bg-gray-900 group-hover:text-white dark:group-hover:bg-gray-100 dark:group-hover:text-gray-900 transition-colors">
                    <i className={item.icon}></i>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm">{item.title}</div>
                    <div className="text-[10px] text-gray-400">{item.category}</div>
                  </div>
                </div>
                <i className="fas fa-chevron-right text-[10px] text-gray-400 group-hover:translate-x-0.5 transition-transform"></i>
              </button>
            ))
          )}
        </div>

        <div className="p-2.5 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center text-[10px] text-gray-400">
          <span>Navigate with click or shortcuts</span>
          <span>RH Management System v1.0</span>
        </div>
      </div>
    </div>
  );
}
