import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export default function PerformanceView() {
  const [goals, setGoals] = useState([]);
  const [cycles, setCycles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    owner: 'Zachary Gomez',
    department: 'Engineering & Tech',
    category: 'Productivity',
    target_date: '2026-10-01',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [gData, cData] = await Promise.all([
      apiService.getGoals(),
      apiService.getReviewCycles()
    ]);
    setGoals(gData || []);
    setCycles(cData || []);
    setLoading(false);
  };

  const handleCreateGoal = async (e) => {
    e.preventDefault();
    if (!formData.title) return;

    await apiService.createGoal(formData);
    setIsModalOpen(false);
    setFormData({
      title: '',
      owner: 'Zachary Gomez',
      department: 'Engineering & Tech',
      category: 'Productivity',
      target_date: '2026-10-01',
    });
    loadData();
  };

  const handleUpdateProgress = async (id, newProgress) => {
    await apiService.updateGoalProgress(id, Number(newProgress));
    loadData();
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#fafafa] dark:bg-gray-900 custom-scroll select-none">
      <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Performance OKRs & Goals</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Track key performance indicators, quarterly goals, and appraisal review cycles</p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-md text-xs font-semibold hover:bg-gray-800 dark:hover:bg-white shadow-xs transition-colors"
          >
            <i className="fas fa-bullseye text-xs"></i>
            <span>Create Goal / OKR</span>
          </button>
        </div>

        {/* Active Performance Review Cycles */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-gray-900 dark:text-white">Performance Review Cycles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cycles.map((cy) => (
              <div key={cy.id} className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-xs flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-sm">{cy.title}</h3>
                  <p className="text-xs text-gray-400 mt-0.5">{cy.participants} participants active in cycle</p>
                </div>
                <div className="text-right">
                  <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400 block">{cy.completion_rate}</span>
                  <span className="text-[10px] text-emerald-500 font-semibold">{cy.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Goals Progress Grid */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-gray-900 dark:text-white">Key Result Objectives (OKRs)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {goals.map((goal) => (
              <div key={goal.id} className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-xs space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">{goal.category} • {goal.department}</span>
                    <h3 className="font-bold text-gray-900 dark:text-white text-sm mt-0.5">{goal.title}</h3>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                    goal.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {goal.status}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-gray-500 dark:text-gray-400">Progress Milestone</span>
                    <span className="text-gray-900 dark:text-white font-mono">{goal.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        goal.progress >= 100 ? 'bg-emerald-500' : 'bg-indigo-600'
                      }`}
                      style={{ width: `${goal.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400">Owner:</span>
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{goal.owner}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] text-gray-400">Update %:</span>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={goal.progress}
                      onChange={(e) => handleUpdateProgress(goal.id, e.target.value)}
                      className="w-20 cursor-pointer accent-indigo-600"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Create Goal Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in">
            <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Create Strategic Goal / OKR</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-times"></i></button>
            </div>

            <form onSubmit={handleCreateGoal} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Goal Description</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Implement automated CI/CD pipeline"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Goal Owner</label>
                  <input
                    type="text"
                    required
                    value={formData.owner}
                    onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Department</label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="Engineering & Tech">Engineering & Tech</option>
                    <option value="Human Resources">Human Resources</option>
                    <option value="Marketing & Growth">Marketing & Growth</option>
                    <option value="Finance & Operations">Finance & Operations</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded text-gray-700 dark:text-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 font-semibold rounded"
                >
                  Save Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
