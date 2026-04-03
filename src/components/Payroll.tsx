/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { HRSystem } from "../models/HRSystem";
import { CreditCard, DollarSign, TrendingUp, FileText, Download, CheckCircle2, MoreVertical, Search, Filter } from "lucide-react";
import { motion } from "motion/react";

const Payroll: React.FC = () => {
  const hrSystem = HRSystem.getInstance();
  const [employees] = useState(hrSystem.getAllEmployees());

  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Payroll Management</h2>
          <p className="text-slate-500">Calculate salaries, manage tax deductions, and process payments.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
            Download All Payslips
          </button>
          <button className="px-4 py-2 bg-blue-600 rounded-lg text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200">
            Process Monthly Payroll
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-blue-500 text-white">
              <DollarSign size={24} />
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">+2.4% vs last month</span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">Total Payroll Cost</h3>
          <p className="text-2xl font-bold text-slate-900 mt-1">$452,300.00</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-emerald-500 text-white">
              <CheckCircle2 size={24} />
            </div>
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">124 Employees</span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">Payment Status</h3>
          <p className="text-2xl font-bold text-slate-900 mt-1">100% Processed</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-amber-500 text-white">
              <TrendingUp size={24} />
            </div>
            <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-1 rounded">Next: Apr 30</span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">Tax & Deductions</h3>
          <p className="text-2xl font-bold text-slate-900 mt-1">$67,845.00</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <FileText className="text-blue-500" size={20} />
            Payroll Records - April 2024
          </h3>
          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search employee..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
              <Filter size={18} className="text-slate-600" />
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Base Salary</th>
                <th className="px-6 py-4">Overtime</th>
                <th className="px-6 py-4">Deductions</th>
                <th className="px-6 py-4">Net Pay</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {employees.map((emp) => {
                const base = 8500; // Mock base
                const overtime = 1200; // Mock overtime
                const tax = (base + overtime) * 0.15;
                const net = base + overtime - tax;

                return (
                  <tr key={emp.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                          {emp.personalData.name[0]}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{emp.personalData.name}</p>
                          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{emp.jobInfo.department}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-700">${base.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm font-medium text-emerald-600">+${overtime.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm font-medium text-rose-600">-${tax.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm font-black text-slate-900">${net.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase">
                        Paid
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors" title="Download Payslip">
                          <Download size={16} />
                        </button>
                        <button className="p-2 hover:bg-slate-100 text-slate-400 rounded-lg transition-colors">
                          <MoreVertical size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Payroll;
