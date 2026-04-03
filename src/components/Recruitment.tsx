/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { HRSystem } from "../models/HRSystem";
import { UserPlus, Search, Filter, MoreVertical, Mail, Phone, Calendar, CheckCircle2, XCircle, Clock, Briefcase } from "lucide-react";
import { motion } from "motion/react";

const Recruitment: React.FC = () => {
  const hrSystem = HRSystem.getInstance();
  const [candidates, setCandidates] = useState(hrSystem.recruitment.candidates);
  const [jobPostings] = useState(hrSystem.recruitment.jobPostings);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Hired": return "bg-emerald-50 text-emerald-600 border-emerald-100";
      case "Interviewing": return "bg-blue-50 text-blue-600 border-blue-100";
      case "Offered": return "bg-purple-50 text-purple-600 border-purple-100";
      case "Rejected": return "bg-rose-50 text-rose-600 border-rose-100";
      default: return "bg-slate-50 text-slate-600 border-slate-100";
    }
  };

  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Recruitment Management</h2>
          <p className="text-slate-500">Manage job postings, track candidates, and schedule interviews.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
            Manage Job Boards
          </button>
          <button className="px-4 py-2 bg-blue-600 rounded-lg text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200">
            Post New Job
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Briefcase className="text-blue-500" size={20} />
              Active Job Postings
            </h3>
            <div className="space-y-4">
              {jobPostings.map((job) => (
                <div key={job.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors cursor-pointer group">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{job.title}</h4>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase">Open</span>
                  </div>
                  <p className="text-xs text-slate-500">{job.department} • 3 Applicants</p>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-2 text-xs font-bold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
              View All Postings
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Clock className="text-amber-500" size={20} />
              Upcoming Interviews
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-amber-50/50 rounded-xl border border-amber-100">
                <p className="text-xs font-bold text-amber-800">Michael Brown</p>
                <p className="text-[10px] text-amber-600 font-medium">Frontend Developer • 2:00 PM Today</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-xs font-bold text-slate-700">Sarah Jenkins</p>
                <p className="text-[10px] text-slate-500 font-medium">UX Designer • 10:00 AM Tomorrow</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <UserPlus className="text-blue-500" size={20} />
                Candidate Pipeline
              </h3>
              <div className="flex gap-3 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input 
                    type="text" 
                    placeholder="Search candidates..." 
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
                    <th className="px-6 py-4">Candidate</th>
                    <th className="px-6 py-4">Position</th>
                    <th className="px-6 py-4">Applied Date</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {candidates.map((candidate) => (
                    <tr key={candidate.id} className="hover:bg-slate-50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                            {candidate.name[0]}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900">{candidate.name}</p>
                            <p className="text-[10px] text-slate-500 font-medium">{candidate.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-700">{candidate.position}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">{candidate.appliedDate}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${getStatusColor(candidate.status)}`}>
                          {candidate.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button className="p-2 hover:bg-emerald-50 text-emerald-600 rounded-lg transition-colors" title="Hire">
                            <CheckCircle2 size={16} />
                          </button>
                          <button className="p-2 hover:bg-rose-50 text-rose-600 rounded-lg transition-colors" title="Reject">
                            <XCircle size={16} />
                          </button>
                          <button className="p-2 hover:bg-slate-100 text-slate-400 rounded-lg transition-colors">
                            <MoreVertical size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recruitment;
