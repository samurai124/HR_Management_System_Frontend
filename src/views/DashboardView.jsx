import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export default function DashboardView({ onNavigate, openSearch }) {
  const [stats, setStats] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tableSearch, setTableSearch] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('All');
  const [selectedRows, setSelectedRows] = useState([]);
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState(null);
  const [clockTimer, setClockTimer] = useState('00:00:00');

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const [sData, empData] = await Promise.all([
        apiService.getDashboardStats(),
        apiService.getEmployees()
      ]);
      setStats(sData);
      setEmployees(empData || []);
      setLoading(false);
    }
    loadData();
  }, []);

  // Clock-in timer logic
  useEffect(() => {
    let interval = null;
    if (isClockedIn && clockInTime) {
      interval = setInterval(() => {
        const diffMs = new Date() - clockInTime;
        const hrs = Math.floor(diffMs / 3600000).toString().padStart(2, '0');
        const mins = Math.floor((diffMs % 3600000) / 60000).toString().padStart(2, '0');
        const secs = Math.floor((diffMs % 60000) / 1000).toString().padStart(2, '0');
        setClockTimer(`${hrs}:${mins}:${secs}`);
      }, 1000);
    } else {
      setClockTimer('00:00:00');
    }
    return () => clearInterval(interval);
  }, [isClockedIn, clockInTime]);

  const handleClockToggle = async () => {
    if (!isClockedIn) {
      await apiService.clockIn({ location: 'Office - Main HQ' });
      setIsClockedIn(true);
      setClockInTime(new Date());
    } else {
      await apiService.clockOut();
      setIsClockedIn(false);
      setClockInTime(null);
    }
  };

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = 
      emp.full_name?.toLowerCase().includes(tableSearch.toLowerCase()) ||
      emp.email?.toLowerCase().includes(tableSearch.toLowerCase()) ||
      emp.department_name?.toLowerCase().includes(tableSearch.toLowerCase()) ||
      emp.company_name?.toLowerCase().includes(tableSearch.toLowerCase());
    
    const matchesDept = filterDepartment === 'All' || emp.department_name === filterDepartment;
    return matchesSearch && matchesDept;
  });

  const toggleSelectAll = () => {
    if (selectedRows.length === filteredEmployees.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(filteredEmployees.map(e => e.id));
    }
  };

  const toggleSelectRow = (id) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter(rId => rId !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#fafafa] dark:bg-gray-900">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-gray-900 border-t-transparent rounded-full animate-spin mx-auto dark:border-gray-100 dark:border-t-transparent"></div>
          <p className="text-xs text-gray-500 font-medium">Loading Dashboard Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#fafafa] dark:bg-gray-900 custom-scroll select-none">
      <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
        
        {/* Dashboard Header (Matching design.html) */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">HR Sales Dashboard</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Real-time workforce performance metrics & management overview</p>
          </div>
          <div className="flex items-center space-x-3 flex-wrap gap-y-2">
            <button 
              onClick={() => onNavigate('attendance')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs font-semibold shadow-xs transition-colors ${
                isClockedIn 
                  ? 'bg-amber-500 hover:bg-amber-600 text-white' 
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              <i className={`fas ${isClockedIn ? 'fa-stop-circle' : 'fa-play-circle'} text-xs`}></i>
              <span>{isClockedIn ? `Clocked In (${clockTimer})` : 'Clock In Now'}</span>
            </button>

            <div className="relative">
              <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs"></i>
              <input 
                onClick={openSearch}
                readOnly
                className="pl-8 pr-8 py-1.5 w-48 border border-gray-200 dark:border-gray-700 rounded-md text-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none cursor-pointer hover:border-gray-300" 
                placeholder="Search (⌘K)..." 
                type="text"
              />
              <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-[10px] text-gray-400 border border-gray-200 dark:border-gray-700 rounded px-1 font-mono">⌘K</span>
            </div>

            <button 
              onClick={() => onNavigate('employees')}
              className="flex items-center space-x-2 px-4 py-1.5 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-md text-xs font-medium shadow-xs hover:bg-gray-800 dark:hover:bg-white transition-colors"
            >
              <i className="fas fa-plus text-xs"></i>
              <span>Add Employee</span>
            </button>
          </div>
        </header>

        {/* KPI Metrics Grid (Matching design.html) */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1 */}
          <div className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-700 shadow-xs flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xs font-medium text-gray-500 dark:text-gray-400">Total Workforce</h3>
              <div className="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-blue-600 dark:text-blue-400 text-xs">
                <i className="fas fa-users"></i>
              </div>
            </div>
            <div className="flex items-baseline space-x-2 mb-1">
              <span className="text-2xl font-bold text-gray-900 dark:text-white">{stats?.totalEmployees || 148}</span>
              <span className="text-xs font-medium text-green-500 flex items-center">
                <i className="fas fa-arrow-up mr-1 text-[8px]"></i> {stats?.totalEmployeesTrend || '+12%'}
              </span>
            </div>
            <p className="text-[10px] text-gray-400">Active full-time & remote team members</p>
          </div>

          {/* Card 2 */}
          <div className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-700 shadow-xs flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xs font-medium text-gray-500 dark:text-gray-400">Monthly Payroll Cost</h3>
              <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 text-xs">
                <i className="fas fa-dollar-sign"></i>
              </div>
            </div>
            <div className="flex items-baseline space-x-2 mb-1">
              <span className="text-2xl font-bold text-gray-900 dark:text-white">${((stats?.monthlyPayroll || 284500) / 1000).toFixed(1)}k</span>
              <span className="text-xs font-medium text-green-500 flex items-center">
                <i className="fas fa-arrow-up mr-1 text-[8px]"></i> {stats?.payrollTrend || '+4.5%'}
              </span>
            </div>
            <p className="text-[10px] text-gray-400">Calculated for current August run</p>
          </div>

          {/* Card 3 */}
          <div className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-700 shadow-xs flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xs font-medium text-gray-500 dark:text-gray-400">Active Leave Requests</h3>
              <div className="w-7 h-7 rounded-lg bg-purple-50 dark:bg-purple-950/50 flex items-center justify-center text-purple-600 dark:text-purple-400 text-xs">
                <i className="fas fa-calendar-alt"></i>
              </div>
            </div>
            <div className="flex items-baseline space-x-2 mb-1">
              <span className="text-2xl font-bold text-gray-900 dark:text-white">{stats?.activeLeaves || 8}</span>
              <span className="text-xs font-medium text-amber-500 flex items-center">
                <i className="fas fa-clock mr-1 text-[8px]"></i> {stats?.pendingApprovals || 6} pending
              </span>
            </div>
            <p className="text-[10px] text-gray-400">Requires HR management review</p>
          </div>

          {/* Card 4 */}
          <div className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-700 shadow-xs flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xs font-medium text-gray-500 dark:text-gray-400">Open Job Vacancies</h3>
              <div className="w-7 h-7 rounded-lg bg-amber-50 dark:bg-amber-950/50 flex items-center justify-center text-amber-600 dark:text-amber-400 text-xs">
                <i className="fas fa-briefcase"></i>
              </div>
            </div>
            <div className="flex items-baseline space-x-2 mb-1">
              <span className="text-2xl font-bold text-gray-900 dark:text-white">{stats?.openPositions || 9}</span>
              <span className="text-xs font-medium text-green-500 flex items-center">
                <i className="fas fa-plus mr-1 text-[8px]"></i> {stats?.openPositionsTrend || '+2 new'}
              </span>
            </div>
            <p className="text-[10px] text-gray-400">64 total applicants in pipeline</p>
          </div>
        </section>

        {/* Revenue Sparkline Cards (Replicating exact SVG curves from design.html) */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1 - Blue */}
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-medium text-gray-400 mb-1">Attendance Rate</h3>
              <div className="text-xl font-bold text-gray-900 dark:text-white mb-1">{stats?.attendanceRate || '96.4%'}</div>
              <div className="flex items-center space-x-2 text-[10px] mb-3">
                <span className="font-medium text-green-500 flex items-center"><i className="fas fa-arrow-up mr-0.5 text-[8px]"></i>4.2%</span>
                <span className="text-gray-400">vs 92.2% last month</span>
              </div>
            </div>
            <div className="relative h-14 w-full my-2">
              <svg className="sparkline-svg" preserveAspectRatio="none" viewBox="0 0 100 30">
                <path d="M0,25 Q10,20 20,25 T40,15 T60,20 T80,5 T100,10" fill="none" stroke="#e5e7eb" strokeWidth="1.5"></path>
                <path d="M0,20 Q10,15 20,25 T40,10 T60,22 T80,8 T100,15" fill="none" stroke="#3b82f6" strokeWidth="1.5"></path>
              </svg>
              <div className="absolute top-0 right-1/4 bg-gray-900 text-white text-[9px] px-1.5 py-0.5 rounded shadow-xs">
                96.4%
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-gray-900 rotate-45"></div>
              </div>
            </div>
            <div className="flex justify-between items-center border-t border-gray-100 dark:border-gray-700 pt-2.5 mt-2">
              <button onClick={() => onNavigate('attendance')} className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-medium flex items-center">
                View Log <i className="fas fa-chevron-right ml-1 text-[8px]"></i>
              </button>
              <button className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"><i className="fas fa-download mr-1"></i> Report</button>
            </div>
          </div>

          {/* Card 2 - Pink */}
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-medium text-gray-400 mb-1">Payroll Execution</h3>
              <div className="text-xl font-bold text-gray-900 dark:text-white mb-1">$284.5k</div>
              <div className="flex items-center space-x-2 text-[10px] mb-3">
                <span className="font-medium text-green-500 flex items-center"><i className="fas fa-arrow-up mr-0.5 text-[8px]"></i>2.8%</span>
                <span className="text-gray-400">148 payslips processed</span>
              </div>
            </div>
            <div className="relative h-14 w-full my-2">
              <svg className="sparkline-svg" preserveAspectRatio="none" viewBox="0 0 100 30">
                <path d="M0,20 Q10,25 20,15 T40,25 T60,10 T80,20 T100,5" fill="none" stroke="#e5e7eb" strokeWidth="1.5"></path>
                <path d="M0,15 Q10,10 20,20 T40,15 T60,25 T80,10 T100,18" fill="none" stroke="#ec4899" strokeWidth="1.5"></path>
              </svg>
              <div className="absolute top-1 right-1/3 bg-gray-900 text-white text-[9px] px-1.5 py-0.5 rounded shadow-xs">
                $284k
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-gray-900 rotate-45"></div>
              </div>
            </div>
            <div className="flex justify-between items-center border-t border-gray-100 dark:border-gray-700 pt-2.5 mt-2">
              <button onClick={() => onNavigate('payroll')} className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-medium flex items-center">
                View Payroll <i className="fas fa-chevron-right ml-1 text-[8px]"></i>
              </button>
              <button className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"><i className="fas fa-download mr-1"></i> Export</button>
            </div>
          </div>

          {/* Card 3 - Purple */}
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-medium text-gray-400 mb-1">OKRs & Goals Completion</h3>
              <div className="text-xl font-bold text-gray-900 dark:text-white mb-1">74.5%</div>
              <div className="flex items-center space-x-2 text-[10px] mb-3">
                <span className="font-medium text-green-500 flex items-center"><i className="fas fa-arrow-up mr-0.5 text-[8px]"></i>8.1%</span>
                <span className="text-gray-400">Q3 target tracking</span>
              </div>
            </div>
            <div className="relative h-14 w-full my-2">
              <svg className="sparkline-svg" preserveAspectRatio="none" viewBox="0 0 100 30">
                <path d="M0,10 Q10,15 20,5 T40,20 T60,5 T80,25 T100,10" fill="none" stroke="#e5e7eb" strokeWidth="1.5"></path>
                <path d="M0,25 Q10,10 20,25 T40,10 T60,20 T80,10 T100,20" fill="none" stroke="#8b5cf6" strokeWidth="1.5"></path>
              </svg>
              <div className="absolute top-1 right-1/3 bg-gray-900 text-white text-[9px] px-1.5 py-0.5 rounded shadow-xs">
                74.5%
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-gray-900 rotate-45"></div>
              </div>
            </div>
            <div className="flex justify-between items-center border-t border-gray-100 dark:border-gray-700 pt-2.5 mt-2">
              <button onClick={() => onNavigate('performance')} className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-medium flex items-center">
                View Goals <i className="fas fa-chevron-right ml-1 text-[8px]"></i>
              </button>
              <button className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"><i className="fas fa-download mr-1"></i> Summary</button>
            </div>
          </div>

          {/* Card 4 - Teal */}
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-medium text-gray-400 mb-1">Recruitment Velocity</h3>
              <div className="text-xl font-bold text-gray-900 dark:text-white mb-1">18 Days</div>
              <div className="flex items-center space-x-2 text-[10px] mb-3">
                <span className="font-medium text-green-500 flex items-center"><i className="fas fa-arrow-down mr-0.5 text-[8px]"></i>-4 days</span>
                <span className="text-gray-400">Avg time-to-hire</span>
              </div>
            </div>
            <div className="relative h-14 w-full my-2">
              <svg className="sparkline-svg" preserveAspectRatio="none" viewBox="0 0 100 30">
                <path d="M0,15 Q10,20 20,10 T40,25 T60,15 T80,5 T100,15" fill="none" stroke="#e5e7eb" strokeWidth="1.5"></path>
                <path d="M0,22 Q10,12 20,22 T40,12 T60,20 T80,15 T100,22" fill="none" stroke="#14b8a6" strokeWidth="1.5"></path>
              </svg>
              <div className="absolute top-2 right-1/4 bg-gray-900 text-white text-[9px] px-1.5 py-0.5 rounded shadow-xs">
                18 days
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-gray-900 rotate-45"></div>
              </div>
            </div>
            <div className="flex justify-between items-center border-t border-gray-100 dark:border-gray-700 pt-2.5 mt-2">
              <button onClick={() => onNavigate('recruitment')} className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-medium flex items-center">
                Pipeline <i className="fas fa-chevron-right ml-1 text-[8px]"></i>
              </button>
              <button className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"><i className="fas fa-download mr-1"></i> Candidates</button>
            </div>
          </div>
        </section>

        {/* Data Table Section (Exact structure from design.html) */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-gray-900 dark:text-white">Active Employee Roster</h2>
            <div className="flex items-center space-x-2">
              <select 
                value={filterDepartment}
                onChange={(e) => setFilterDepartment(e.target.value)}
                className="px-2.5 py-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md text-xs text-gray-700 dark:text-gray-200 focus:outline-none"
              >
                <option value="All">All Departments</option>
                <option value="Engineering & Tech">Engineering & Tech</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Marketing & Growth">Marketing & Growth</option>
                <option value="Finance & Operations">Finance & Operations</option>
                <option value="Sales & Customer Success">Sales & Customer Success</option>
              </select>

              <button 
                onClick={() => onNavigate('employees')}
                className="flex items-center space-x-2 px-3 py-1.5 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-md text-xs font-medium shadow-xs hover:bg-gray-800 dark:hover:bg-white"
              >
                <i className="fas fa-plus text-[10px]"></i>
                <span>Add Employee</span>
              </button>
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xs overflow-hidden text-xs">
            {/* Table Toolbar */}
            <div className="p-3 border-b border-gray-200 dark:border-gray-700 flex flex-wrap items-center justify-between gap-3 bg-gray-50/50 dark:bg-gray-800/50">
              <div className="flex items-center space-x-2">
                <input 
                  type="checkbox"
                  checked={selectedRows.length > 0 && selectedRows.length === filteredEmployees.length}
                  onChange={toggleSelectAll}
                  className="rounded border-gray-300 text-gray-900 focus:ring-gray-900 h-3.5 w-3.5"
                />
                <span className="text-gray-600 dark:text-gray-300 font-medium text-xs">
                  {selectedRows.length > 0 ? `${selectedRows.length} Selected` : 'Select All'}
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <div className="relative">
                  <i className="fas fa-search absolute left-2.5 top-1/2 transform -translate-y-1/2 text-gray-400 text-[10px]"></i>
                  <input 
                    type="text"
                    value={tableSearch}
                    onChange={(e) => setTableSearch(e.target.value)}
                    placeholder="Filter employee name or role..."
                    className="pl-7 pr-2 py-1 w-48 border border-gray-200 dark:border-gray-700 rounded-md bg-white dark:bg-gray-700 text-xs text-gray-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div className="w-px h-3.5 bg-gray-300 dark:bg-gray-700"></div>

                <button className="flex items-center space-x-1 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                  <i className="fas fa-filter text-[10px]"></i>
                  <span>Filters</span>
                </button>

                {selectedRows.length > 0 && (
                  <button className="flex items-center space-x-1 text-red-600 dark:text-red-400 font-medium">
                    <i className="fas fa-trash text-[10px]"></i>
                    <span>Delete ({selectedRows.length})</span>
                  </button>
                )}
              </div>
            </div>

            {/* The Data Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse whitespace-nowrap">
                <thead>
                  <tr className="text-gray-500 dark:text-gray-400 font-medium border-b border-gray-100 dark:border-gray-700 bg-gray-50/30 dark:bg-gray-900/30">
                    <th className="p-3 w-10 text-center">
                      <input 
                        type="checkbox"
                        checked={selectedRows.length > 0 && selectedRows.length === filteredEmployees.length}
                        onChange={toggleSelectAll}
                        className="rounded border-gray-300 text-gray-900 focus:ring-gray-900 h-3.5 w-3.5"
                      />
                    </th>
                    <th className="p-3">Employee Name <i className="fas fa-chevron-down text-[8px] ml-1"></i></th>
                    <th className="p-3">Company <i className="fas fa-chevron-down text-[8px] ml-1"></i></th>
                    <th className="p-3">Department <i className="fas fa-chevron-down text-[8px] ml-1"></i></th>
                    <th className="p-3">Phone <i className="fas fa-chevron-down text-[8px] ml-1"></i></th>
                    <th className="p-3">Joining Date <i className="fas fa-chevron-down text-[8px] ml-1"></i></th>
                    <th className="p-3">Projects <i className="fas fa-chevron-down text-[8px] ml-1"></i></th>
                    <th className="p-3">Status <i className="fas fa-chevron-down text-[8px] ml-1"></i></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700 text-gray-700 dark:text-gray-300">
                  {filteredEmployees.map((emp) => {
                    const isSelected = selectedRows.includes(emp.id);
                    return (
                      <tr 
                        key={emp.id} 
                        className={`hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${
                          isSelected ? 'bg-gray-50 dark:bg-gray-700/60' : ''
                        }`}
                      >
                        <td className="p-3 text-center">
                          <input 
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleSelectRow(emp.id)}
                            className="rounded border-gray-300 text-gray-900 focus:ring-gray-900 h-3.5 w-3.5"
                          />
                        </td>
                        <td className="p-3">
                          <div className="flex items-center space-x-2.5">
                            <img 
                              alt={emp.full_name} 
                              className="w-6 h-6 rounded-full object-cover border border-gray-200 dark:border-gray-600" 
                              src={emp.avatar}
                            />
                            <div>
                              <span className="font-semibold text-gray-900 dark:text-white block">{emp.full_name}</span>
                              <span className="text-[10px] text-gray-400 block">{emp.designation}</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-3 text-gray-600 dark:text-gray-300 font-medium">{emp.company_name}</td>
                        <td className="p-3 text-gray-500 dark:text-gray-400">{emp.department_name}</td>
                        <td className="p-3">
                          <div className="flex items-center space-x-1.5">
                            <img alt="flag" className="w-3.5 h-2.5 rounded-xs" src={emp.flag || 'https://flagcdn.com/w20/us.png'} />
                            <span className="font-mono text-[11px]">{emp.phone}</span>
                          </div>
                        </td>
                        <td className="p-3 text-gray-500 dark:text-gray-400 font-mono text-[11px]">{emp.joining_date}</td>
                        <td className="p-3">
                          <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
                            <i className="fas fa-folder text-gray-400 text-[10px]"></i>
                            <span className="font-bold">{emp.projects_count || 12}</span>
                          </div>
                        </td>
                        <td className="p-3">
                          {emp.status === 'Active' && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span> Active
                            </span>
                          )}
                          {emp.status === 'On Leave' && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1.5"></span> On Leave
                            </span>
                          )}
                          {emp.status !== 'Active' && emp.status !== 'On Leave' && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mr-1.5"></span> {emp.status}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Table Pagination */}
            <div className="p-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-xs bg-white dark:bg-gray-800">
              <div className="flex items-center space-x-1">
                <button className="w-6 h-6 flex items-center justify-center rounded border border-gray-200 dark:border-gray-700 text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700">
                  <i className="fas fa-chevron-left text-[8px]"></i>
                </button>
                <button className="w-6 h-6 flex items-center justify-center rounded border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 font-bold">1</button>
                <button className="w-6 h-6 flex items-center justify-center rounded text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700">2</button>
                <button className="w-6 h-6 flex items-center justify-center rounded text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700">3</button>
                <span className="text-gray-400 px-1">...</span>
                <button className="w-6 h-6 flex items-center justify-center rounded border border-gray-200 dark:border-gray-700 text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700">
                  <i className="fas fa-chevron-right text-[8px]"></i>
                </button>
              </div>
              <span className="text-gray-400 text-[11px]">Showing {filteredEmployees.length} of {employees.length} Employees</span>
              <button onClick={() => onNavigate('employees')} className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium">View All Employees</button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
