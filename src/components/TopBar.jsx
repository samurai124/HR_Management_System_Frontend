import React from 'react';

export default function TopBar({ currentTabTitle, openSearch, openSettings, onQuickAction }) {
  return (
    <div className="shrink-0">
      {/* Top Browser Bar Mockup (Inspired by design.html) */}
      <div className="h-10 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 shadow-xs relative z-20 text-xs">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>
          <span className="text-[11px] font-medium text-gray-400 ml-2 hidden sm:inline-block">RH Management Platform</span>
        </div>

        <div className="w-1/3 max-w-md bg-gray-100 dark:bg-gray-700/70 rounded-md h-6.5 flex items-center justify-center text-[11px] text-gray-500 dark:text-gray-300 font-mono border border-gray-200/50 dark:border-gray-600/50">
          <i className="fas fa-lock mr-1.5 text-[9px] text-green-500"></i>
          <span>app.rh-management.io / {currentTabTitle.toLowerCase().replace(/\s+/g, '-')}</span>
        </div>

        <div className="flex items-center space-x-3 text-xs text-gray-500 dark:text-gray-400">
          <span className="hidden md:flex items-center space-x-1.5 bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-400 px-2 py-0.5 rounded text-[10px] font-semibold border border-green-200 dark:border-green-800">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            <span>API Online</span>
          </span>
        </div>
      </div>
    </div>
  );
}
