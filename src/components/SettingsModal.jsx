import React, { useState } from 'react';
import { getApiUrl, setApiUrl } from '../services/api';
import { useTheme } from '../context/ThemeContext';

export default function SettingsModal({ isOpen, onClose }) {
  const [url, setUrl] = useState(getApiUrl());
  const [testStatus, setTestStatus] = useState(null);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const { darkMode, toggleDarkMode } = useTheme();

  if (!isOpen) return null;

  const handleSave = () => {
    setApiUrl(url);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleTestConnection = async () => {
    setTestStatus('testing');
    try {
      const res = await fetch(`${url}/dashboard/stats`, {
        method: 'GET',
        headers: { 'Accept': 'application/json' },
        signal: AbortSignal.timeout(5000),
      });
      // 401 = server is up but requires auth — still a successful connection
      if (res.ok || res.status === 401) {
        setTestStatus('success');
      } else {
        setTestStatus('failed');
      }
    } catch (e) {
      setTestStatus('failed');
    }
  };

  const handleResetData = () => {
    if (window.confirm('Reset all local mock demo data (added employees, leave requests, announcements, etc.) back to default?')) {
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith('rh_mock_')) {
          localStorage.removeItem(key);
        }
      });
      window.location.reload();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-xs p-4">
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in">
        {/* Header */}
        <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <i className="fas fa-cog text-gray-700 dark:text-gray-200"></i>
            <h2 className="text-base font-bold text-gray-900 dark:text-white">Settings & API Configuration</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1">
            <i className="fas fa-times text-sm"></i>
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5 text-xs text-gray-700 dark:text-gray-200">
          {/* API Backend URL */}
          <div>
            <label className="block font-semibold mb-1.5 text-gray-900 dark:text-gray-100">
              Laravel Backend API Endpoint URL
            </label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="http://localhost:8000/api/v1"
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-1 focus:ring-gray-900 focus:outline-none"
              />
              <button
                onClick={handleTestConnection}
                className="px-3 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-md font-medium text-gray-800 dark:text-gray-200"
              >
                Test
              </button>
            </div>
            <p className="text-[10px] text-gray-400 mt-1">
              Connects to your Laravel backend located at <code className="bg-gray-100 dark:bg-gray-700 px-1 py-0.5 rounded">C:\Users\Pc\Desktop\RH_managment_systeme</code>.
            </p>

            {testStatus === 'testing' && (
              <div className="mt-2 text-amber-600 dark:text-amber-400 flex items-center space-x-1.5">
                <i className="fas fa-spinner fa-spin text-xs"></i>
                <span>Testing connection to {url}...</span>
              </div>
            )}
            {testStatus === 'success' && (
              <div className="mt-2 text-green-600 dark:text-green-400 flex items-center space-x-1.5 font-medium">
                <i className="fas fa-check-circle"></i>
                <span>Successfully connected to Laravel API!</span>
              </div>
            )}
            {testStatus === 'failed' && (
              <div className="mt-2 text-amber-600 dark:text-amber-400 flex items-center space-x-1.5">
                <i className="fas fa-info-circle"></i>
                <span>Backend offline or unreachable. Frontend is using high-fidelity local stateful mock mode.</span>
              </div>
            )}
          </div>

          {/* Theme Preference */}
          <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center">
            <div>
              <div className="font-semibold text-gray-900 dark:text-white">Dark Theme Interface</div>
              <div className="text-[10px] text-gray-400">Switch UI background colors & contrast</div>
            </div>
            <button
              onClick={toggleDarkMode}
              className={`px-3 py-1.5 rounded-md font-medium text-xs transition-colors ${
                darkMode ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-800'
              }`}
            >
              {darkMode ? 'Dark Mode Active' : 'Light Mode Active'}
            </button>
          </div>

          {/* Reset Demo Data */}
          <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center">
            <div>
              <div className="font-semibold text-gray-900 dark:text-white">Reset Demo Data</div>
              <div className="text-[10px] text-gray-400">Clear stored employees & requests to initial state</div>
            </div>
            <button
              onClick={handleResetData}
              className="px-3 py-1.5 bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400 hover:bg-red-100 rounded-md font-medium text-xs border border-red-200 dark:border-red-800"
            >
              Reset Data
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center">
          {savedSuccess ? (
            <span className="text-green-600 text-xs font-semibold flex items-center">
              <i className="fas fa-check mr-1"></i> Saved API Settings!
            </span>
          ) : (
            <span className="text-[10px] text-gray-400">RH Management System v1.0</span>
          )}
          <div className="flex space-x-2">
            <button
              onClick={onClose}
              className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-md text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-1.5 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-md text-xs font-semibold hover:bg-gray-800 shadow-xs"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
