/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { HRSystem } from "../models/HRSystem";
import { Clock, Play, Square, History, Calendar, CheckCircle2, AlertCircle } from "lucide-react";
import { motion } from "motion/react";

const Attendance: React.FC = () => {
  const hrSystem = HRSystem.getInstance();
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [records, setRecords] = useState(hrSystem.attendance.records);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleClockIn = () => {
    hrSystem.attendance.clockIn("EMP001");
    setIsClockedIn(true);
    setRecords([...hrSystem.attendance.records]);
  };

  const handleClockOut = () => {
    hrSystem.attendance.clockOut("EMP001");
    setIsClockedIn(false);
    setRecords([...hrSystem.attendance.records]);
  };

  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header>
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Attendance & Time Tracking</h2>
        <p className="text-slate-500">Track work hours, manage shifts, and monitor overtime.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl text-center space-y-6"
          >
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Current Time</h3>
              <p className="text-5xl font-black text-slate-900 font-mono tracking-tighter">
                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </p>
              <p className="text-sm text-slate-500 font-medium">{currentTime.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}</p>
            </div>

            <div className="pt-4">
              {!isClockedIn ? (
                <button 
                  onClick={handleClockIn}
                  className="w-full py-6 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-black text-xl shadow-lg shadow-emerald-200 transition-all active:scale-95 flex items-center justify-center gap-3"
                >
                  <Play fill="currentColor" size={24} />
                  CLOCK IN
                </button>
              ) : (
                <button 
                  onClick={handleClockOut}
                  className="w-full py-6 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl font-black text-xl shadow-lg shadow-rose-200 transition-all active:scale-95 flex items-center justify-center gap-3"
                >
                  <Square fill="currentColor" size={24} />
                  CLOCK OUT
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Shift Start</p>
                <p className="text-sm font-bold text-slate-700">09:00 AM</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Shift End</p>
                <p className="text-sm font-bold text-slate-700">05:00 PM</p>
              </div>
            </div>
          </motion.div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <AlertCircle className="text-amber-500" size={20} />
              Policy Reminders
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                Overtime requires manager approval.
              </li>
              <li className="flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                Break time is 1 hour (12:00 - 13:00).
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <History className="text-blue-500" size={20} />
                Recent Logs
              </h3>
              <button className="text-sm font-bold text-blue-600 hover:underline">Export CSV</button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Clock In</th>
                    <th className="px-6 py-4">Clock Out</th>
                    <th className="px-6 py-4">Overtime</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {records.length > 0 ? (
                    records.map((record) => (
                      <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 text-sm font-bold text-slate-700">{record.date}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{record.clockIn}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{record.clockOut || "—"}</td>
                        <td className="px-6 py-4 text-sm font-bold text-blue-600">{record.overtime}h</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${record.clockOut ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"}`}>
                            {record.clockOut ? "Completed" : "In Progress"}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-slate-400 font-medium">
                        No attendance records found for this period.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
