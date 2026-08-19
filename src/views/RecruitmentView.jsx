import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export default function RecruitmentView() {
  const [jobs, setJobs] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [activeTab, setActiveTab] = useState('pipeline'); // 'pipeline' | 'jobs'
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    department: 'Engineering & Tech',
    location: 'Remote / NYC',
    type: 'Full-Time',
    salary_range: '$100k - $130k',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [jData, cData] = await Promise.all([
      apiService.getJobOpenings(),
      apiService.getCandidates()
    ]);
    setJobs(jData || []);
    setCandidates(cData || []);
    setLoading(false);
  };

  const handlePostJob = async (e) => {
    e.preventDefault();
    if (!formData.title) return;

    await apiService.createJobOpening(formData);
    setIsModalOpen(false);
    setFormData({
      title: '',
      department: 'Engineering & Tech',
      location: 'Remote / NYC',
      type: 'Full-Time',
      salary_range: '$100k - $130k',
    });
    loadData();
  };

  const handleStageMove = async (candidateId, nextStage) => {
    await apiService.updateCandidateStage(candidateId, nextStage);
    loadData();
  };

  const stages = ['Applied', 'Screening', 'Interview', 'Offer', 'Hired'];

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#fafafa] dark:bg-gray-900 custom-scroll select-none">
      <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Recruitment & Hiring Pipeline</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Manage job postings, candidate applications, and recruitment stage pipeline</p>
          </div>

          <div className="flex items-center space-x-3">
            <div className="bg-gray-200 dark:bg-gray-700 p-0.5 rounded-lg flex text-xs">
              <button
                onClick={() => setActiveTab('pipeline')}
                className={`px-3 py-1.5 rounded-md font-semibold transition-colors ${
                  activeTab === 'pipeline' 
                    ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-xs' 
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900'
                }`}
              >
                <i className="fas fa-columns mr-1.5"></i> Kanban Board
              </button>
              <button
                onClick={() => setActiveTab('jobs')}
                className={`px-3 py-1.5 rounded-md font-semibold transition-colors ${
                  activeTab === 'jobs' 
                    ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-xs' 
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900'
                }`}
              >
                <i className="fas fa-briefcase mr-1.5"></i> Openings ({jobs.length})
              </button>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-md text-xs font-semibold hover:bg-gray-800 dark:hover:bg-white shadow-xs transition-colors"
            >
              <i className="fas fa-plus text-xs"></i>
              <span>Post New Job</span>
            </button>
          </div>
        </div>

        {/* Pipeline Tab (Kanban Board) */}
        {activeTab === 'pipeline' && (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-start">
            {stages.map((stage) => {
              const stageCandidates = candidates.filter(c => c.stage === stage);
              return (
                <div key={stage} className="bg-gray-100 dark:bg-gray-800/60 p-3 rounded-xl border border-gray-200/80 dark:border-gray-700 min-h-[420px] space-y-3">
                  <div className="flex justify-between items-center px-1">
                    <span className="font-bold text-xs text-gray-800 dark:text-gray-200">{stage}</span>
                    <span className="text-[10px] font-bold bg-white dark:bg-gray-700 px-2 py-0.5 rounded-full text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600">
                      {stageCandidates.length}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {stageCandidates.map((cand) => (
                      <div key={cand.id} className="bg-white dark:bg-gray-800 p-3.5 rounded-lg border border-gray-200 dark:border-gray-700 shadow-xs space-y-2 hover:border-gray-300 transition-all">
                        <div>
                          <h4 className="font-bold text-xs text-gray-900 dark:text-white">{cand.name}</h4>
                          <p className="text-[10px] text-gray-400 mt-0.5">{cand.job_title}</p>
                        </div>

                        <div className="flex items-center justify-between text-[10px] text-gray-500 border-t border-gray-100 dark:border-gray-700 pt-2">
                          <span className="font-mono">{cand.phone}</span>
                          <span className="text-amber-500 font-bold flex items-center">
                            <i className="fas fa-star text-[8px] mr-1"></i> {cand.rating}
                          </span>
                        </div>

                        {/* Move Stage Action Menu */}
                        <div className="pt-1 flex items-center justify-between">
                          <span className="text-[9px] text-gray-400">Move:</span>
                          <div className="flex space-x-1">
                            {stages.filter(s => s !== stage).slice(0, 2).map((stg) => (
                              <button
                                key={stg}
                                onClick={() => handleStageMove(cand.id, stg)}
                                className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 text-gray-700 dark:text-gray-200 rounded text-[9px] font-medium"
                              >
                                → {stg}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Jobs Tab */}
        {activeTab === 'jobs' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-xs space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-sm">{job.title}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{job.department} • {job.location}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                    job.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {job.status}
                  </span>
                </div>

                <div className="space-y-1 text-xs text-gray-600 dark:text-gray-300">
                  <div className="flex justify-between"><span className="text-gray-400">Job Type:</span> <span className="font-medium">{job.type}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Salary Compensation:</span> <span className="font-semibold text-gray-900 dark:text-white">{job.salary_range}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Applicants in Pipeline:</span> <span className="font-bold text-indigo-600">{job.candidates_count} candidates</span></div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Post Job Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in">
            <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Post New Job Opening</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-times"></i></button>
            </div>

            <form onSubmit={handlePostJob} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Job Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Senior DevOps & Cloud Architect"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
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
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Location</label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Salary Range</label>
                <input
                  type="text"
                  placeholder="$110,000 - $140,000"
                  value={formData.salary_range}
                  onChange={(e) => setFormData({ ...formData, salary_range: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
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
                  Publish Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
