/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  Users, 
  UserPlus, 
  Clock, 
  CreditCard, 
  TrendingUp, 
  GraduationCap, 
  Calendar, 
  FileText, 
  UserCircle, 
  ShieldCheck, 
  LogOut, 
  LayoutDashboard,
  Briefcase
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "employees", label: "Employee Info", icon: Users },
    { id: "recruitment", label: "Recruitment", icon: UserPlus },
    { id: "attendance", label: "Attendance", icon: Clock },
    { id: "payroll", label: "Payroll", icon: CreditCard },
    { id: "performance", label: "Performance", icon: TrendingUp },
    { id: "training", label: "Training", icon: GraduationCap },
    { id: "leave", label: "Leave Management", icon: Calendar },
    { id: "benefits", label: "Benefits", icon: Briefcase },
    { id: "compliance", label: "Compliance", icon: FileText },
    { id: "self-service", label: "Self-Service", icon: UserCircle },
    { id: "security", label: "Security", icon: ShieldCheck },
    { id: "separation", label: "Separation", icon: LogOut },
  ];

  return (
    <div className="w-64 bg-slate-900 text-slate-300 h-screen flex flex-col border-r border-slate-800">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <ShieldCheck className="text-blue-500" />
          NexusHR
        </h1>
        <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest">Enterprise Suite</p>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-4 scrollbar-hide">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors hover:bg-slate-800 hover:text-white ${
              activeTab === item.id ? "bg-blue-600 text-white" : ""
            }`}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-2 py-3">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xs">
            JD
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium text-white truncate">John Doe</p>
            <p className="text-xs text-slate-500 truncate">Administrator</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
