/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { 
  Users, 
  UserPlus, 
  Clock, 
  CreditCard, 
  TrendingUp, 
  GraduationCap, 
  Calendar, 
  FileText, 
  ShieldCheck, 
  Briefcase,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

const Dashboard: React.FC = () => {
  const stats = [
    { label: "Total Employees", value: "124", icon: Users, color: "bg-blue-500", change: "+4.2%", trend: "up" },
    { label: "Active Jobs", value: "12", icon: UserPlus, color: "bg-emerald-500", change: "+2.1%", trend: "up" },
    { label: "Attendance Rate", value: "98.2%", icon: Clock, color: "bg-amber-500", change: "-0.5%", trend: "down" },
    { label: "Payroll Status", value: "Processed", icon: CreditCard, color: "bg-purple-500", change: "On Time", trend: "up" },
  ];

  const recentActivities = [
    { id: 1, type: "Hiring", message: "Michael Brown moved to Interview stage", time: "2 hours ago" },
    { id: 2, type: "Leave", message: "Alice Johnson requested Vacation leave", time: "4 hours ago" },
    { id: 3, type: "Performance", message: "Q1 Reviews completed for Engineering", time: "Yesterday" },
    { id: 4, type: "Training", message: "New 'Cybersecurity Basics' course published", time: "2 days ago" },
  ];

  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">System Overview</h2>
          <p className="text-slate-500">Welcome back, Administrator. Here's what's happening today.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
            Generate Report
          </button>
          <button className="px-4 py-2 bg-blue-600 rounded-lg text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200">
            Add Employee
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.color} text-white`}>
                <stat.icon size={24} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold ${stat.trend === "up" ? "text-emerald-600" : "text-rose-600"}`}>
                {stat.change}
                {stat.trend === "up" ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              </div>
            </div>
            <h3 className="text-slate-500 text-sm font-medium">{stat.label}</h3>
            <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <TrendingUp className="text-blue-500" size={20} />
              Performance Trends
            </h3>
            <div className="h-64 bg-slate-50 rounded-xl border border-dashed border-slate-200 flex items-center justify-center text-slate-400 font-medium">
              [Interactive Performance Chart Placeholder]
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Calendar className="text-amber-500" size={20} />
                Upcoming Leaves
              </h3>
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-xs">
                      {i === 1 ? "AJ" : "MB"}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-900">{i === 1 ? "Alice Johnson" : "Michael Brown"}</p>
                      <p className="text-xs text-slate-500">{i === 1 ? "Vacation • 5 days" : "Sick • 2 days"}</p>
                    </div>
                    <div className="text-xs font-medium text-slate-400">Starts Apr {10 + i}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <GraduationCap className="text-purple-500" size={20} />
                Training Progress
              </h3>
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold text-slate-700">{i === 1 ? "Cybersecurity Basics" : "Leadership 101"}</span>
                      <span className="text-slate-500">{i === 1 ? "75%" : "40%"}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${i === 1 ? "bg-blue-500" : "bg-purple-500"}`} 
                        style={{ width: i === 1 ? "75%" : "40%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-fit">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <ShieldCheck className="text-emerald-500" size={20} />
            Recent Activity
          </h3>
          <div className="space-y-6">
            {recentActivities.map((activity, idx) => (
              <div key={activity.id} className="relative pl-6 border-l-2 border-slate-100 last:border-l-0 pb-6 last:pb-0">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-blue-500" />
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                    {activity.type}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">{activity.time}</span>
                </div>
                <p className="text-sm text-slate-700 font-medium leading-tight">
                  {activity.message}
                </p>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-3 text-sm font-bold text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
            View All Logs
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
