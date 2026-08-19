import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export default function AttendanceView() {
  const [attendance, setAttendance] = useState([]);
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState(null);
  const [timerStr, setTimerStr] = useState('00:00:00');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAttendance();
  }, []);

  const loadAttendance = async () => {
    setLoading(true);
    const data = await apiService.getAttendance();
    setAttendance(data || []);
    setLoading(false);
  };

  useEffect(() => {
    let interval = null;
    if (isClockedIn && clockInTime) {
      interval = setInterval(() => {
        const diff = new Date() - clockInTime;
        const hrs = Math.floor(diff / 3600000).toString().padStart(2, '0');
        const mins = Math.floor((diff % 3600000) / 60000).toString().padStart(2, '0');
        const secs = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
        setTimerStr(`${hrs}:${mins}:${secs}`);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isClockedIn, clockInTime]);

  const handleClockToggle = async () => {
    if (!isClockedIn) {
      const rec = await apiService.clockIn({ location: 'Office - Main HQ' });
      setIsClockedIn(true);
      setClockInTime(new Date());
      loadAttendance();
    } else {
      await apiService.clockOut();
      setIsClockedIn(false);
      setClockInTime(null);
      setTimerStr('00:00:00');
      loadAttendance();
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#fafafa] dark:bg-gray-900 custom-scroll select-none">
      <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
        
        {/* Header */}
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Attendance & Time Tracking</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">Monitor employee check-ins, working hours, and time logs</p>
        </div>

        {/* Live Clock-In Action Banner Card */}
        <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white p-6 rounded-xl shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-2xl">
              <i className={`fas ${isClockedIn ? 'fa-user-clock text-amber-400' : 'fa-clock text-emerald-400'}`}></i>
            </div>
            <div>
              <div className="text-xs text-gray-300 font-medium">Interactive Punch Clock Widget</div>
              <h2 className="text-xl font-bold">
                {isClockedIn ? `Work Shift Active (${timerStr})` : 'Ready to Start Shift'}
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">
                {isClockedIn ? 'Your shift duration is actively recording.' : 'Click to record your clock-in timestamp.'}
              </p>
            </div>
          </div>

          <button
            onClick={handleClockToggle}
            className={`px-6 py-3 rounded-xl font-bold text-sm shadow-lg transition-transform active:scale-95 flex items-center space-x-2 ${
              isClockedIn 
                ? 'bg-amber-500 hover:bg-amber-600 text-white' 
                : 'bg-emerald-500 hover:bg-emerald-600 text-white'
            }`}
          >
            <i className={`fas ${isClockedIn ? 'fa-stop-circle' : 'fa-play-circle'} text-base`}></i>
            <span>{isClockedIn ? 'Clock Out Now' : 'Clock In Shift'}</span>
          </button>
        </div>

        {/* Stats Summary Row */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 shadow-xs">
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">On Time Check-ins</div>
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">142</div>
            <div className="text-[10px] text-gray-400">96% of total workforce</div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 shadow-xs">
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Late Arrivals</div>
            <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">6</div>
            <div className="text-[10px] text-gray-400">Average delay: 14 mins</div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 shadow-xs">
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">On Leave Today</div>
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">8</div>
            <div className="text-[10px] text-gray-400">Approved leave requests</div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 shadow-xs">
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Avg Work Hours</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">8h 35m</div>
            <div className="text-[10px] text-gray-400">Calculated over past 30 days</div>
          </div>
        </div>

        {/* Attendance Records Table */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xs overflow-hidden text-xs">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gray-50/50 dark:bg-gray-900/40">
            <h2 className="font-bold text-gray-900 dark:text-white text-sm">Today's Attendance Logs (August 11, 2026)</h2>
            <button className="px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-md text-xs font-semibold hover:bg-gray-100 dark:hover:bg-gray-700">
              <i className="fas fa-download mr-1"></i> Export Attendance CSV
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="text-gray-500 dark:text-gray-400 font-semibold border-b border-gray-100 dark:border-gray-700">
                  <th className="p-3">Employee</th>
                  <th className="p-3">Clock In</th>
                  <th className="p-3">Clock Out</th>
                  <th className="p-3">Total Work Hours</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">IP Address</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700 text-gray-700 dark:text-gray-300">
                {attendance.map((rec) => (
                  <tr key={rec.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="p-3">
                      <div className="flex items-center space-x-2.5">
                        <img src={rec.avatar} alt="" className="w-6 h-6 rounded-full object-cover border border-gray-200 dark:border-gray-600" />
                        <span className="font-semibold text-gray-900 dark:text-white">{rec.employee_name}</span>
                      </div>
                    </td>
                    <td className="p-3 font-mono font-medium">{rec.clock_in}</td>
                    <td className="p-3 font-mono font-medium text-gray-500">{rec.clock_out}</td>
                    <td className="p-3 font-semibold text-gray-900 dark:text-white">{rec.work_hours}</td>
                    <td className="p-3 text-gray-500">{rec.location}</td>
                    <td className="p-3 font-mono text-[11px] text-gray-400">{rec.ip_address}</td>
                    <td className="p-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold ${
                        rec.status === 'On Time' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${rec.status === 'On Time' ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                        {rec.status}
                      </span>
                    </td>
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
