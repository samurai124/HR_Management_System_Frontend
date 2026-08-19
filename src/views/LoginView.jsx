import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function LoginView() {
  const { login, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setError(null);
    setSubmitting(true);
    const res = await login(email, password);
    setSubmitting(false);

    if (!res.success) {
      setError(res.message || 'Invalid credentials. Please check your email and password.');
    }
  };

  const handleQuickLogin = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    login(demoEmail, demoPassword);
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4 select-none font-sans">
      <div className="w-full max-w-md space-y-6 animate-fade-in">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-gray-900 dark:bg-gray-100 rounded-xl flex items-center justify-center shadow-md mx-auto">
            <span className="text-white dark:text-gray-900 text-lg font-bold">RH</span>
          </div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">RH Management System</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">Enterprise HR & Payroll Authorization Portal</p>
        </div>

        {/* Login Card */}
        <div className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl space-y-6">
          
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {error && (
              <div className="p-3 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-lg text-red-600 dark:text-red-400 text-xs flex items-center space-x-2 animate-fade-in">
                <i className="fas fa-exclamation-circle text-sm flex-shrink-0"></i>
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">
                Work Email Address
              </label>
              <div className="relative">
                <i className="fas fa-envelope absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs"></i>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@hrms.com"
                  className="w-full pl-9 pr-3 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-xs focus:ring-2 focus:ring-gray-900 focus:outline-none transition-shadow"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-semibold text-gray-700 dark:text-gray-300">
                  Password
                </label>
                <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Please contact system administrator to reset password.'); }} className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 hover:underline">
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <i className="fas fa-lock absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs"></i>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-9 pr-10 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-xs focus:ring-2 focus:ring-gray-900 focus:outline-none transition-shadow"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
                >
                  <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || loading}
              className="w-full py-2.5 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-lg font-bold text-xs hover:bg-gray-800 dark:hover:bg-white transition-all shadow-md flex items-center justify-center space-x-2"
            >
              {submitting ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Sign In to RH Portal</span>
                  <i className="fas fa-arrow-right text-[10px]"></i>
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Login Preset Buttons */}
          <div className="pt-4 border-t border-gray-100 dark:border-gray-700 space-y-2">
            <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider text-center">
              Quick Demo One-Click Login
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <button
                type="button"
                onClick={() => handleQuickLogin('admin@hrms.com', 'password123')}
                className="p-2 border border-gray-200 dark:border-gray-700 hover:border-gray-900 dark:hover:border-white rounded-lg text-left bg-gray-50 dark:bg-gray-700/50 hover:bg-white dark:hover:bg-gray-700 transition-all group"
              >
                <div className="font-bold text-gray-900 dark:text-white flex items-center space-x-1">
                  <span>👑 HR Director</span>
                </div>
                <div className="text-[10px] text-gray-400 truncate">admin@hrms.com</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('manager.engineering@hrms.com', 'password123')}
                className="p-2 border border-gray-200 dark:border-gray-700 hover:border-gray-900 dark:hover:border-white rounded-lg text-left bg-gray-50 dark:bg-gray-700/50 hover:bg-white dark:hover:bg-gray-700 transition-all group"
              >
                <div className="font-bold text-gray-900 dark:text-white flex items-center space-x-1">
                  <span>🛠️ Eng Manager</span>
                </div>
                <div className="text-[10px] text-gray-400 truncate">manager.engineering@...</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('manager.sales@hrms.com', 'password123')}
                className="p-2 border border-gray-200 dark:border-gray-700 hover:border-gray-900 dark:hover:border-white rounded-lg text-left bg-gray-50 dark:bg-gray-700/50 hover:bg-white dark:hover:bg-gray-700 transition-all group"
              >
                <div className="font-bold text-gray-900 dark:text-white flex items-center space-x-1">
                  <span>💼 Sales VP</span>
                </div>
                <div className="text-[10px] text-gray-400 truncate">manager.sales@hrms.com</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('john.dev@hrms.com', 'password123')}
                className="p-2 border border-gray-200 dark:border-gray-700 hover:border-gray-900 dark:hover:border-white rounded-lg text-left bg-gray-50 dark:bg-gray-700/50 hover:bg-white dark:hover:bg-gray-700 transition-all group"
              >
                <div className="font-bold text-gray-900 dark:text-white flex items-center space-x-1">
                  <span>💻 Developer</span>
                </div>
                <div className="text-[10px] text-gray-400 truncate">john.dev@hrms.com</div>
              </button>
            </div>
          </div>

        </div>

        <div className="text-center text-[11px] text-gray-400">
          RH Management System v1.0 • Protected by Sanctum Bearer Token Auth
        </div>

      </div>
    </div>
  );
}
