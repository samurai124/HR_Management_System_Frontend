import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export default function PayrollView() {
  const [runs, setRuns] = useState([]);
  const [payslips, setPayslips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPayslip, setSelectedPayslip] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: 'Global Payroll September 2026',
    month: 'September 2026',
    gross_amount: 290000,
    tax_amount: 55000,
    net_amount: 235000,
    total_employees: 148,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [rData, pData] = await Promise.all([
      apiService.getPayrollRuns(),
      apiService.getPayslips()
    ]);
    setRuns(rData || []);
    setPayslips(pData || []);
    setLoading(false);
  };

  const handleCreateRun = async (e) => {
    e.preventDefault();
    await apiService.createPayrollRun(formData);
    setIsModalOpen(false);
    loadData();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#fafafa] dark:bg-gray-900 custom-scroll select-none">
      <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Payroll & Salary Payslips</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Process monthly payroll runs, issue digital payslips, and manage salary components</p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-md text-xs font-semibold hover:bg-gray-800 dark:hover:bg-white shadow-xs transition-colors"
          >
            <i className="fas fa-play text-xs"></i>
            <span>Execute Payroll Run</span>
          </button>
        </div>

        {/* Recent Payroll Runs */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-gray-900 dark:text-white">Payroll Execution Cycles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {runs.map((run) => (
              <div key={run.id} className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-xs space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-900 dark:text-white text-sm">{run.month}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                    run.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {run.status}
                  </span>
                </div>

                <div className="space-y-1 text-xs text-gray-600 dark:text-gray-300">
                  <div className="flex justify-between"><span className="text-gray-400">Gross Disbursement:</span> <span className="font-bold">${run.gross_amount?.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Tax Deductions:</span> <span className="font-mono">${run.tax_amount?.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Net Pay:</span> <span className="font-bold text-emerald-600">${run.net_amount?.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Employees Paid:</span> <span>{run.total_employees} staff</span></div>
                </div>

                <div className="pt-2 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center text-[10px] text-gray-400">
                  <span>Executed: {run.executed_at}</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline cursor-pointer">View Breakdown →</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payslips Table */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-xs overflow-hidden text-xs">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gray-50/50 dark:bg-gray-900/40">
            <h2 className="font-bold text-gray-900 dark:text-white text-sm">Generated Employee Payslips (August 2026)</h2>
            <button className="px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-md text-xs font-semibold hover:bg-gray-100 dark:hover:bg-gray-700">
              <i className="fas fa-file-pdf mr-1 text-red-500"></i> Download All Batch PDFs
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="text-gray-500 dark:text-gray-400 font-semibold border-b border-gray-100 dark:border-gray-700">
                  <th className="p-3">Employee</th>
                  <th className="p-3">Code</th>
                  <th className="p-3">Designation</th>
                  <th className="p-3">Base Monthly</th>
                  <th className="p-3">Allowances</th>
                  <th className="p-3">Deductions</th>
                  <th className="p-3">Net Salary</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700 text-gray-700 dark:text-gray-300">
                {payslips.map((ps) => (
                  <tr key={ps.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="p-3 font-bold text-gray-900 dark:text-white">{ps.employee_name}</td>
                    <td className="p-3 font-mono text-[11px] text-gray-400">{ps.employee_code}</td>
                    <td className="p-3 text-gray-500">{ps.designation}</td>
                    <td className="p-3 font-mono">${ps.base_salary?.toLocaleString()}</td>
                    <td className="p-3 font-mono text-emerald-600">+${ps.allowances?.toLocaleString()}</td>
                    <td className="p-3 font-mono text-red-500">-${ps.deductions?.toLocaleString()}</td>
                    <td className="p-3 font-bold text-emerald-600 dark:text-emerald-400">${ps.net_pay?.toLocaleString()}</td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => setSelectedPayslip(ps)}
                        className="px-3 py-1 bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 rounded font-semibold text-[10px] hover:bg-gray-800"
                      >
                        <i className="fas fa-eye mr-1"></i> View Payslip
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Execute Payroll Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in">
            <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Execute Monthly Payroll</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><i className="fas fa-times"></i></button>
            </div>

            <form onSubmit={handleCreateRun} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Run Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Month Period</label>
                  <input
                    type="text"
                    required
                    value={formData.month}
                    onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Staff Count</label>
                  <input
                    type="number"
                    value={formData.total_employees}
                    onChange={(e) => setFormData({ ...formData, total_employees: Number(e.target.value) })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Gross Total ($)</label>
                  <input
                    type="number"
                    value={formData.gross_amount}
                    onChange={(e) => setFormData({ ...formData, gross_amount: Number(e.target.value) })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Tax Total ($)</label>
                  <input
                    type="number"
                    value={formData.tax_amount}
                    onChange={(e) => setFormData({ ...formData, tax_amount: Number(e.target.value) })}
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
                  Confirm & Execute
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Printable Payslip Modal */}
      {selectedPayslip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl w-full max-w-xl overflow-hidden animate-fade-in p-6 space-y-6 printable-area">
            {/* Payslip Header */}
            <div className="flex justify-between items-start border-b border-gray-200 dark:border-gray-700 pb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">NEXUS CORP GLOBAL</h2>
                <p className="text-xs text-gray-400">Official Monthly Salary Advice Payslip</p>
              </div>
              <div className="text-right">
                <div className="text-xs font-bold text-gray-900 dark:text-white">{selectedPayslip.month}</div>
                <div className="text-[10px] font-mono text-gray-400">Ref: PAY-{selectedPayslip.id}</div>
              </div>
            </div>

            {/* Employee Metadata */}
            <div className="grid grid-cols-2 gap-4 text-xs bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
              <div><span className="text-gray-400">Employee Name:</span> <span className="font-bold text-gray-900 dark:text-white block">{selectedPayslip.employee_name}</span></div>
              <div><span className="text-gray-400">Employee Code:</span> <span className="font-mono text-gray-900 dark:text-white block">{selectedPayslip.employee_code}</span></div>
              <div><span className="text-gray-400">Designation:</span> <span className="font-medium text-gray-900 dark:text-white block">{selectedPayslip.designation}</span></div>
              <div><span className="text-gray-400">Payment Status:</span> <span className="font-bold text-emerald-600 block">DIRECT DEPOSIT PAID</span></div>
            </div>

            {/* Salary Line Items Table */}
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700 text-gray-400 font-semibold">
                  <th className="py-2">Component Category</th>
                  <th className="py-2 text-right">Amount ($)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700 text-gray-700 dark:text-gray-300">
                <tr><td className="py-2 font-medium">Basic Monthly Base Salary</td><td className="py-2 text-right font-mono">${selectedPayslip.base_salary?.toLocaleString()}</td></tr>
                <tr><td className="py-2 text-emerald-600 font-medium">+ Housing & Transport Allowance</td><td className="py-2 text-right font-mono text-emerald-600">+${selectedPayslip.allowances?.toLocaleString()}</td></tr>
                <tr><td className="py-2 text-emerald-600 font-medium">+ Performance Incentive Bonus</td><td className="py-2 text-right font-mono text-emerald-600">+${selectedPayslip.bonuses?.toLocaleString()}</td></tr>
                <tr><td className="py-2 text-red-500 font-medium">- Statutory Income Tax & Social Security</td><td className="py-2 text-right font-mono text-red-500">-${selectedPayslip.deductions?.toLocaleString()}</td></tr>
              </tbody>
            </table>

            {/* Total Net Pay */}
            <div className="flex justify-between items-center p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-lg">
              <span className="font-bold text-emerald-900 dark:text-emerald-200 text-sm">TOTAL NET DISBURSED SALARY</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-300 text-xl font-mono">${selectedPayslip.net_pay?.toLocaleString()}</span>
            </div>

            {/* Footer Actions */}
            <div className="flex justify-between items-center pt-2">
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 rounded font-semibold text-xs flex items-center space-x-2"
              >
                <i className="fas fa-print"></i>
                <span>Print / Download PDF</span>
              </button>

              <button
                onClick={() => setSelectedPayslip(null)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded font-semibold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
