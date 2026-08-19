import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export default function AuditLogsView() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    setLoading(true);
    const data = await apiService.getAuditLogs();
    setLogs(data || []);
    setLoading(false);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#fafafa] dark:bg-gray-900 custom-scroll select-none">
      <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
        
        {/* Header */}
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">System Security Audit Logs</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">Complete audit trail of user activities, administrative actions, and system events</p>
        </div>

        {/* Audit Log Table */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xs overflow-hidden text-xs">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gray-50/50 dark:bg-gray-900/40">
            <h2 className="font-bold text-gray-900 dark:text-white text-sm">System Action Log History</h2>
            <button className="px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-md text-xs font-semibold hover:bg-gray-100 dark:hover:bg-gray-700">
              <i className="fas fa-download mr-1"></i> Export Log Records
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="text-gray-500 dark:text-gray-400 font-semibold border-b border-gray-100 dark:border-gray-700">
                  <th className="p-3">ID</th>
                  <th className="p-3">User</th>
                  <th className="p-3">Action Description</th>
                  <th className="p-3">IP Address</th>
                  <th className="p-3">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700 text-gray-700 dark:text-gray-300">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="p-3 font-mono text-[11px] text-gray-400">#{log.id}</td>
                    <td className="p-3 font-bold text-gray-900 dark:text-white">{log.user}</td>
                    <td className="p-3 text-gray-800 dark:text-gray-200 font-medium">{log.action}</td>
                    <td className="p-3 font-mono text-[11px] text-gray-500">{log.ip}</td>
                    <td className="p-3 font-mono text-[11px] text-gray-400">{log.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
