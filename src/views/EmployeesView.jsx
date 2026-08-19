import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export default function EmployeesView() {
  const [employees, setEmployees] = useState([]);
  const [orgChart, setOrgChart] = useState(null);
  const [activeTab, setActiveTab] = useState('directory'); // 'directory' | 'orgchart'
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'grid'
  const [search, setSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmp, setSelectedEmp] = useState(null);

  // New Employee Form State
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    company_name: 'Nexus Corp Global',
    department_name: 'Engineering & Tech',
    designation: '',
    base_salary: 85000,
    joining_date: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [empData, orgData] = await Promise.all([
      apiService.getEmployees(),
      apiService.getOrgChart()
    ]);
    setEmployees(empData || []);
    setOrgChart(orgData);
    setLoading(false);
  };

  const handleAddEmployee = async (e) => {
    e.preventDefault();
    if (!formData.first_name || !formData.last_name || !formData.email) return;

    await apiService.createEmployee(formData);
    setIsModalOpen(false);
    setFormData({
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      company_name: 'Nexus Corp Global',
      department_name: 'Engineering & Tech',
      designation: '',
      base_salary: 85000,
      joining_date: new Date().toISOString().split('T')[0],
    });
    loadData();
  };

  const handleDeleteEmployee = async (id) => {
    if (window.confirm('Are you sure you want to remove this employee record?')) {
      await apiService.deleteEmployee(id);
      loadData();
    }
  };

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = 
      emp.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      emp.email?.toLowerCase().includes(search.toLowerCase()) ||
      emp.designation?.toLowerCase().includes(search.toLowerCase());
    const matchesDept = departmentFilter === 'All' || emp.department_name === departmentFilter;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#fafafa] dark:bg-gray-900 custom-scroll select-none">
      <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Employees & Organization</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Manage employee directory, staff profiles, and organizational tree</p>
          </div>

          <div className="flex items-center space-x-3">
            {/* View Switcher Tabs */}
            <div className="bg-gray-200 dark:bg-gray-700 p-0.5 rounded-lg flex text-xs">
              <button
                onClick={() => setActiveTab('directory')}
                className={`px-3 py-1.5 rounded-md font-semibold transition-colors ${
                  activeTab === 'directory' 
                    ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-xs' 
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900'
                }`}
              >
                <i className="fas fa-list mr-1.5"></i> Directory
              </button>
              <button
                onClick={() => setActiveTab('orgchart')}
                className={`px-3 py-1.5 rounded-md font-semibold transition-colors ${
                  activeTab === 'orgchart' 
                    ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-xs' 
                    : 'text-gray-600 dark:text-gray-300 hover:text-gray-900'
                }`}
              >
                <i className="fas fa-sitemap mr-1.5"></i> Org Hierarchy
              </button>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-md text-xs font-semibold hover:bg-gray-800 dark:hover:bg-white shadow-xs transition-colors"
            >
              <i className="fas fa-user-plus text-xs"></i>
              <span>Add Employee</span>
            </button>
          </div>
        </div>

        {/* Directory Tab */}
        {activeTab === 'directory' && (
          <div className="space-y-4">
            {/* Filter Bar */}
            <div className="bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-200 dark:border-gray-700 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center space-x-3 flex-1 min-w-[240px]">
                <div className="relative flex-1">
                  <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs"></i>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search employee name, designation, email..."
                    className="w-full pl-9 pr-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-700 text-xs text-gray-900 dark:text-white focus:outline-none focus:bg-white"
                  />
                </div>

                <select
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                  className="px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-700 text-xs text-gray-800 dark:text-white focus:outline-none"
                >
                  <option value="All">All Departments</option>
                  <option value="Engineering & Tech">Engineering & Tech</option>
                  <option value="Human Resources">Human Resources</option>
                  <option value="Marketing & Growth">Marketing & Growth</option>
                  <option value="Finance & Operations">Finance & Operations</option>
                  <option value="Sales & Customer Success">Sales & Customer Success</option>
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <div className="border border-gray-200 dark:border-gray-700 rounded-md overflow-hidden bg-white dark:bg-gray-800 flex">
                  <button 
                    onClick={() => setViewMode('list')} 
                    className={`p-1.5 text-xs ${viewMode === 'list' ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white' : 'text-gray-400'}`}
                  >
                    <i className="fas fa-bars"></i>
                  </button>
                  <button 
                    onClick={() => setViewMode('grid')} 
                    className={`p-1.5 text-xs ${viewMode === 'grid' ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white' : 'text-gray-400'}`}
                  >
                    <i className="fas fa-th"></i>
                  </button>
                </div>
              </div>
            </div>

            {/* Employee Content View */}
            {viewMode === 'list' ? (
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xs overflow-hidden text-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse whitespace-nowrap">
                    <thead>
                      <tr className="text-gray-500 dark:text-gray-400 font-semibold border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/40">
                        <th className="p-3">Employee</th>
                        <th className="p-3">Code</th>
                        <th className="p-3">Department</th>
                        <th className="p-3">Company</th>
                        <th className="p-3">Phone</th>
                        <th className="p-3">Base Salary</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700 text-gray-700 dark:text-gray-300">
                      {filteredEmployees.map((emp) => (
                        <tr key={emp.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                          <td className="p-3">
                            <div className="flex items-center space-x-3">
                              <img src={emp.avatar} alt="" className="w-8 h-8 rounded-full object-cover border border-gray-200 dark:border-gray-600" />
                              <div>
                                <span className="font-bold text-gray-900 dark:text-white block">{emp.full_name}</span>
                                <span className="text-[10px] text-gray-400 block">{emp.designation}</span>
                              </div>
                            </div>
                          </td>
                          <td className="p-3 font-mono text-[11px] text-gray-500 dark:text-gray-400">{emp.employee_code}</td>
                          <td className="p-3 font-medium">{emp.department_name}</td>
                          <td className="p-3 text-gray-500 dark:text-gray-400">{emp.company_name}</td>
                          <td className="p-3 font-mono text-[11px]">{emp.phone}</td>
                          <td className="p-3 font-semibold text-gray-900 dark:text-white">${emp.base_salary?.toLocaleString()}/yr</td>
                          <td className="p-3">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold ${
                              emp.status === 'Active' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                            }`}>
                              <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${emp.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                              {emp.status}
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            <div className="flex items-center justify-end space-x-2">
                              <button 
                                onClick={() => setSelectedEmp(emp)}
                                className="p-1 hover:text-gray-900 dark:hover:text-white text-gray-400"
                                title="View Details"
                              >
                                <i className="fas fa-eye text-xs"></i>
                              </button>
                              <button 
                                onClick={() => handleDeleteEmployee(emp.id)}
                                className="p-1 hover:text-red-600 text-gray-400"
                                title="Delete"
                              >
                                <i className="fas fa-trash text-xs"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredEmployees.map((emp) => (
                  <div key={emp.id} className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-xs space-y-4 hover:border-gray-300 transition-all">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <img src={emp.avatar} alt="" className="w-10 h-10 rounded-full object-cover border border-gray-200 dark:border-gray-600" />
                        <div>
                          <h3 className="font-bold text-gray-900 dark:text-white text-sm">{emp.full_name}</h3>
                          <p className="text-xs text-gray-400">{emp.designation}</p>
                        </div>
                      </div>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold ${
                        emp.status === 'Active' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {emp.status}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs text-gray-600 dark:text-gray-300 border-t border-b border-gray-100 dark:border-gray-700 py-3">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Department:</span>
                        <span className="font-medium">{emp.department_name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Email:</span>
                        <span className="font-mono text-[11px] truncate max-w-[170px]">{emp.email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Base Salary:</span>
                        <span className="font-semibold text-gray-900 dark:text-white">${emp.base_salary?.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-1">
                      <button onClick={() => setSelectedEmp(emp)} className="text-xs font-semibold text-gray-900 dark:text-white hover:underline">
                        View Profile →
                      </button>
                      <button onClick={() => handleDeleteEmployee(emp.id)} className="text-xs text-red-500 hover:text-red-700">
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Org Chart Tab */}
        {activeTab === 'orgchart' && orgChart && (
          <div className="bg-white dark:bg-gray-800 p-8 rounded-xl border border-gray-200 dark:border-gray-700 shadow-xs text-center space-y-8">
            <h2 className="text-base font-bold text-gray-900 dark:text-white">Engineering & Management Org Tree</h2>
            
            {/* Root Node */}
            <div className="inline-block bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 p-4 rounded-xl shadow-md min-w-[220px]">
              <img src={orgChart.avatar} alt="" className="w-12 h-12 rounded-full mx-auto mb-2 border-2 border-white dark:border-gray-900 object-cover" />
              <div className="font-bold text-sm">{orgChart.name}</div>
              <div className="text-xs opacity-80">{orgChart.title}</div>
              <div className="mt-1 text-[10px] bg-white/20 dark:bg-black/10 px-2 py-0.5 rounded-full inline-block font-mono">{orgChart.department}</div>
            </div>

            <div className="w-0.5 h-8 bg-gray-300 dark:bg-gray-600 mx-auto"></div>

            {/* Children Grid */}
            <div className="flex justify-center gap-8 flex-wrap">
              {orgChart.children?.map((child) => (
                <div key={child.id} className="space-y-4">
                  <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-xl border border-gray-200 dark:border-gray-600 shadow-xs min-w-[200px]">
                    <img src={child.avatar} alt="" className="w-10 h-10 rounded-full mx-auto mb-2 object-cover" />
                    <div className="font-bold text-sm text-gray-900 dark:text-white">{child.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-300">{child.title}</div>
                  </div>

                  {child.children?.length > 0 && (
                    <div className="space-y-2">
                      <div className="w-0.5 h-6 bg-gray-300 dark:bg-gray-600 mx-auto"></div>
                      <div className="flex gap-4 justify-center">
                        {child.children.map(sub => (
                          <div key={sub.id} className="bg-white dark:bg-gray-800 p-3 rounded-lg border border-gray-200 dark:border-gray-700 shadow-xs text-xs min-w-[160px]">
                            <img src={sub.avatar} alt="" className="w-8 h-8 rounded-full mx-auto mb-1 object-cover" />
                            <div className="font-semibold text-gray-900 dark:text-white">{sub.name}</div>
                            <div className="text-[10px] text-gray-400">{sub.title}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Add Employee Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in">
            <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Add New Employee Record</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-times"></i></button>
            </div>

            <form onSubmit={handleAddEmployee} className="p-5 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">First Name</label>
                  <input
                    type="text"
                    required
                    value={formData.first_name}
                    onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Last Name</label>
                  <input
                    type="text"
                    required
                    value={formData.last_name}
                    onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Work Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Job Title / Designation</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Senior Software Engineer"
                    value={formData.designation}
                    onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Department</label>
                  <select
                    value={formData.department_name}
                    onChange={(e) => setFormData({ ...formData, department_name: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="Engineering & Tech">Engineering & Tech</option>
                    <option value="Human Resources">Human Resources</option>
                    <option value="Marketing & Growth">Marketing & Growth</option>
                    <option value="Finance & Operations">Finance & Operations</option>
                    <option value="Sales & Customer Success">Sales & Customer Success</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Phone Number</label>
                  <input
                    type="text"
                    placeholder="+1 555 019 4432"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Annual Base Salary ($)</label>
                  <input
                    type="number"
                    value={formData.base_salary}
                    onChange={(e) => setFormData({ ...formData, base_salary: Number(e.target.value) })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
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
                  Save Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Employee Details Modal */}
      {selectedEmp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in p-6 space-y-4">
            <div className="flex items-center space-x-4">
              <img src={selectedEmp.avatar} alt="" className="w-14 h-14 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600" />
              <div>
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">{selectedEmp.full_name}</h3>
                <p className="text-xs text-gray-400">{selectedEmp.designation}</p>
                <span className="text-[10px] font-mono bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded text-gray-600 dark:text-gray-300">{selectedEmp.employee_code}</span>
              </div>
            </div>

            <div className="space-y-2 text-xs text-gray-600 dark:text-gray-300 border-t border-b border-gray-100 dark:border-gray-700 py-3">
              <div className="flex justify-between"><span className="text-gray-400">Company:</span> <span className="font-medium">{selectedEmp.company_name}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Department:</span> <span className="font-medium">{selectedEmp.department_name}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Email:</span> <span className="font-mono">{selectedEmp.email}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Phone:</span> <span className="font-mono">{selectedEmp.phone}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Joining Date:</span> <span className="font-mono">{selectedEmp.joining_date}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Base Salary:</span> <span className="font-bold text-gray-900 dark:text-white">${selectedEmp.base_salary?.toLocaleString()}/yr</span></div>
            </div>

            <div className="flex justify-end">
              <button onClick={() => setSelectedEmp(null)} className="px-4 py-1.5 bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 rounded font-semibold text-xs">
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
