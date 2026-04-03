/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import EmployeeList from "./components/EmployeeList";
import Attendance from "./components/Attendance";
import Payroll from "./components/Payroll";
import Recruitment from "./components/Recruitment";
import { motion, AnimatePresence } from "motion/react";

const Placeholder: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div className="p-8 space-y-8 bg-slate-50 min-h-screen flex flex-col items-center justify-center text-center">
    <div className="w-24 h-24 bg-blue-100 rounded-3xl flex items-center justify-center text-blue-600 mb-6">
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    </div>
    <h2 className="text-3xl font-bold text-slate-900 tracking-tight">{title}</h2>
    <p className="text-slate-500 max-w-md">{description}</p>
    <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95">
      Configure Module
    </button>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "employees":
        return <EmployeeList />;
      case "attendance":
        return <Attendance />;
      case "payroll":
        return <Payroll />;
      case "recruitment":
        return <Recruitment />;
      case "performance":
        return <Placeholder title="Performance Management" description="Set goals, conduct appraisals, and manage 360-degree feedback systems for your team." />;
      case "training":
        return <Placeholder title="Training & Development" description="Create training schedules, track learning progress, and manage employee certifications." />;
      case "leave":
        return <Placeholder title="Leave Management" description="Manage leave requests, approval workflows, and track employee leave balances." />;
      case "benefits":
        return <Placeholder title="Benefits Management" description="Administer health insurance, retirement plans, and performance-based bonuses." />;
      case "compliance":
        return <Placeholder title="Compliance & Reporting" description="Ensure legal compliance with labor laws and generate detailed HR audit reports." />;
      case "self-service":
        return <Placeholder title="Employee Self-Service" description="Allow employees to update personal data, request time off, and view payslips directly." />;
      case "security":
        return <Placeholder title="Security & Data Privacy" description="Manage role-based access control, data encryption, and system audit logs." />;
      case "separation":
        return <Placeholder title="Separation & Exit" description="Manage resignations, conduct exit interviews, and process final settlements." />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-900 overflow-hidden font-sans antialiased">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto bg-slate-50 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
