import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export default function CompaniesView() {
  const [companies, setCompanies] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isCompModalOpen, setIsCompModalOpen] = useState(false);
  const [isDeptModalOpen, setIsDeptModalOpen] = useState(false);

  const [compData, setCompData] = useState({ name: '', code: '', email: '', phone: '', country: 'United States' });
  const [deptData, setDeptData] = useState({ name: '', code: '', company_name: 'Nexus Corp Global', manager_name: 'Amanda Montgomery', budget: '$500,000' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [cData, dData] = await Promise.all([
      apiService.getCompanies(),
      apiService.getDepartments()
    ]);
    setCompanies(cData || []);
    setDepartments(dData || []);
    setLoading(false);
  };

  const handleAddCompany = async (e) => {
    e.preventDefault();
    if (!compData.name) return;
    await apiService.createCompany(compData);
    setIsCompModalOpen(false);
    loadData();
  };

  const handleAddDepartment = async (e) => {
    e.preventDefault();
    if (!deptData.name) return;
    await apiService.createDepartment(deptData);
    setIsDeptModalOpen(false);
    loadData();
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#fafafa] dark:bg-gray-900 custom-scroll select-none">
      <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Companies & Department Structures</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Manage multi-entity enterprise structures, subsidiaries, and departments</p>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={() => setIsDeptModalOpen(true)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-xs font-semibold hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              + Add Department
            </button>
            <button
              onClick={() => setIsCompModalOpen(true)}
              className="px-4 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-md text-xs font-semibold hover:bg-gray-800 dark:hover:bg-white shadow-xs"
            >
              + Add Company Entity
            </button>
          </div>
        </div>

        {/* Companies Cards */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-gray-900 dark:text-white">Corporate Subsidiary Entities</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {companies.map((c) => (
              <div key={c.id} className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-xs space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-base">{c.name}</h3>
                    <span className="text-[10px] font-mono bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded text-gray-500">{c.code}</span>
                  </div>
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{c.employees_count} Employees</span>
                </div>

                <div className="space-y-1 text-xs text-gray-500 dark:text-gray-400">
                  <div><i className="fas fa-envelope mr-1.5 text-gray-400"></i> {c.email}</div>
                  <div><i className="fas fa-phone mr-1.5 text-gray-400"></i> {c.phone}</div>
                  <div><i className="fas fa-globe mr-1.5 text-gray-400"></i> {c.country}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Departments Grid */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-gray-900 dark:text-white">Operational Departments</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {departments.map((d) => (
              <div key={d.id} className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-xs space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-gray-900 dark:text-white text-sm">{d.name}</h3>
                  <span className="text-[10px] font-mono bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded">{d.code}</span>
                </div>

                <div className="space-y-1.5 text-xs text-gray-600 dark:text-gray-300">
                  <div className="flex justify-between"><span className="text-gray-400">Company:</span> <span className="font-medium">{d.company_name}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Department Lead:</span> <span className="font-semibold text-gray-900 dark:text-white">{d.manager_name}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Annual Budget:</span> <span className="font-mono font-bold text-emerald-600">{d.budget}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Headcount:</span> <span>{d.employees_count} members</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Add Company Modal */}
      {isCompModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in">
            <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Add Company Entity</h2>
              <button onClick={() => setIsCompModalOpen(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-times"></i></button>
            </div>
            <form onSubmit={handleAddCompany} className="p-5 space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Company Name</label>
                <input type="text" required value={compData.name} onChange={(e) => setCompData({...compData, name: e.target.value})} className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Company Code</label>
                  <input type="text" required placeholder="e.g. NCG" value={compData.code} onChange={(e) => setCompData({...compData, code: e.target.value})} className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Country</label>
                  <input type="text" required value={compData.country} onChange={(e) => setCompData({...compData, country: e.target.value})} className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Email</label>
                <input type="email" required value={compData.email} onChange={(e) => setCompData({...compData, email: e.target.value})} className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
              </div>
              <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex justify-end space-x-2">
                <button type="button" onClick={() => setIsCompModalOpen(false)} className="px-3 py-1.5 border border-gray-300 rounded">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-gray-900 text-white font-semibold rounded">Save Company</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Dept Modal */}
      {isDeptModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in">
            <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Add Department</h2>
              <button onClick={() => setIsDeptModalOpen(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-times"></i></button>
            </div>
            <form onSubmit={handleAddDepartment} className="p-5 space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Department Name</label>
                <input type="text" required value={deptData.name} onChange={(e) => setDeptData({...deptData, name: e.target.value})} className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Dept Code</label>
                  <input type="text" required placeholder="ENG" value={deptData.code} onChange={(e) => setDeptData({...deptData, code: e.target.value})} className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Manager Name</label>
                  <input type="text" required value={deptData.manager_name} onChange={(e) => setDeptData({...deptData, manager_name: e.target.value})} className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                </div>
              </div>
              <div className="pt-3 border-t border-gray-100 dark:border-gray-700 flex justify-end space-x-2">
                <button type="button" onClick={() => setIsDeptModalOpen(false)} className="px-3 py-1.5 border border-gray-300 rounded">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-gray-900 text-white font-semibold rounded">Save Dept</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
