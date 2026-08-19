import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export default function LeaveView() {
  const [requests, setRequests] = useState([]);
  const [types, setTypes] = useState([]);
  const [balances, setBalances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState('All');

  const [formData, setFormData] = useState({
    employee_name: 'Amanda Montgomery',
    leave_type: 'Paid Annual Leave',
    start_date: '',
    end_date: '',
    reason: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [rData, tData, bData] = await Promise.all([
      apiService.getLeaveRequests(),
      apiService.getLeaveTypes(),
      apiService.getLeaveBalances()
    ]);
    setRequests(rData || []);
    setTypes(tData || []);
    setBalances(bData || []);
    setLoading(false);
  };

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    if (!formData.start_date || !formData.end_date || !formData.reason) return;

    // calculate days count
    const start = new Date(formData.start_date);
    const end = new Date(formData.end_date);
    const diffTime = Math.abs(end - start);
    const days_count = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    await apiService.createLeaveRequest({
      ...formData,
      days_count
    });

    setIsModalOpen(false);
    setFormData({
      employee_name: 'Amanda Montgomery',
      leave_type: 'Paid Annual Leave',
      start_date: '',
      end_date: '',
      reason: '',
    });
    loadData();
  };

  const handleApprove = async (id) => {
    await apiService.approveLeave(id);
    loadData();
  };

  const handleReject = async (id) => {
    await apiService.rejectLeave(id);
    loadData();
  };

  const filteredRequests = requests.filter(r => filterStatus === 'All' || r.status === filterStatus);

  // Safely resolve leave_type — backend may return a string or a full LeaveType object
  const resolveLeaveType = (leaveType) => {
    if (!leaveType) return 'N/A';
    if (typeof leaveType === 'string') return leaveType;
    if (typeof leaveType === 'object') return leaveType.name ?? 'N/A';
    return String(leaveType);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#fafafa] dark:bg-gray-900 custom-scroll select-none">
      <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Leave & Time Off Management</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Review leave applications, manage employee leave balances & approvals</p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-md text-xs font-semibold hover:bg-gray-800 dark:hover:bg-white shadow-xs transition-colors"
          >
            <i className="fas fa-plus text-xs"></i>
            <span>Submit Leave Request</span>
          </button>
        </div>

        {/* Leave Types Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {types.slice(0, 4).map((t) => (
            <div key={t.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-xs space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-gray-700 dark:text-gray-200">{t.name}</span>
                <span className={`w-2.5 h-2.5 rounded-full ${t.color}`}></span>
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{t.max_days} Days</div>
              <p className="text-[10px] text-gray-400">{t.is_paid ? '100% Paid Allowance' : 'Unpaid Leave Policy'}</p>
            </div>
          ))}
        </div>

        {/* Leave Requests Table */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xs overflow-hidden text-xs">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex flex-wrap items-center justify-between gap-3 bg-gray-50/50 dark:bg-gray-900/40">
            <h2 className="font-bold text-gray-900 dark:text-white text-sm">Leave Applications</h2>

            <div className="flex items-center space-x-2">
              <span className="text-gray-400">Filter Status:</span>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-2.5 py-1 border border-gray-200 dark:border-gray-700 rounded-md bg-white dark:bg-gray-700 text-xs text-gray-800 dark:text-white focus:outline-none"
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending Approvals</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="text-gray-500 dark:text-gray-400 font-semibold border-b border-gray-100 dark:border-gray-700">
                  <th className="p-3">Employee</th>
                  <th className="p-3">Leave Type</th>
                  <th className="p-3">Duration</th>
                  <th className="p-3">Total Days</th>
                  <th className="p-3">Reason</th>
                  <th className="p-3">Applied On</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700 text-gray-700 dark:text-gray-300">
                {filteredRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="p-3">
                      <div className="flex items-center space-x-2.5">
                        <img src={req.avatar} alt="" className="w-6 h-6 rounded-full object-cover border border-gray-200 dark:border-gray-600" />
                        <span className="font-bold text-gray-900 dark:text-white">{req.employee_name}</span>
                      </div>
                    </td>
                    <td className="p-3 font-medium text-gray-800 dark:text-gray-200">{resolveLeaveType(req.leave_type)}</td>
                    <td className="p-3 font-mono text-[11px] text-gray-500">{req.start_date} → {req.end_date}</td>
                    <td className="p-3 font-bold text-gray-900 dark:text-white">{req.days_count} Days</td>
                    <td className="p-3 text-gray-500 max-w-[200px] truncate">{req.reason}</td>
                    <td className="p-3 text-gray-400 font-mono text-[11px]">{req.created_at}</td>
                    <td className="p-3">
                      {req.status === 'Approved' && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                          <i className="fas fa-check mr-1.5 text-[8px]"></i> Approved
                        </span>
                      )}
                      {req.status === 'Pending' && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1.5"></span> Pending
                        </span>
                      )}
                      {req.status === 'Rejected' && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300">
                          <i className="fas fa-times mr-1.5 text-[8px]"></i> Rejected
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-right">
                      {req.status === 'Pending' ? (
                        <div className="flex justify-end space-x-1.5">
                          <button
                            onClick={() => handleApprove(req.id)}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[10px] font-semibold shadow-xs"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleReject(req.id)}
                            className="px-2.5 py-1 bg-red-50 text-red-600 hover:bg-red-100 rounded text-[10px] font-semibold border border-red-200"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] text-gray-400 italic">Decision Recorded</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Create Leave Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in">
            <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Submit New Leave Request</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-times"></i></button>
            </div>

            <form onSubmit={handleCreateRequest} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Employee Name</label>
                <input
                  type="text"
                  required
                  value={formData.employee_name}
                  onChange={(e) => setFormData({ ...formData, employee_name: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Leave Category</label>
                <select
                  value={formData.leave_type}
                  onChange={(e) => setFormData({ ...formData, leave_type: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  {types.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Start Date</label>
                  <input
                    type="date"
                    required
                    value={formData.start_date}
                    onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">End Date</label>
                  <input
                    type="date"
                    required
                    value={formData.end_date}
                    onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Reason / Notes</label>
                <textarea
                  required
                  rows="3"
                  placeholder="Provide brief details for HR approval..."
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                ></textarea>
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
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
