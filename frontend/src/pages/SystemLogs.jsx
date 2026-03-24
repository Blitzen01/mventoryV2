import React from "react";
import Sidebar from "../api/sidebar.jsx";
import { FiCpu, FiActivity, FiAlertCircle } from "react-icons/fi";

function SystemLogs() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-sans flex">
      <aside className="w-64 bg-[#111827] border-r border-slate-800 flex-shrink-0 hidden md:flex flex-col">
        <Sidebar />
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="bg-[#111827] border-b border-slate-800 px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <FiCpu className="text-amber-400" /> System Diagnostics
          </h2>
          <input
            type="text"
            placeholder="Search system events..."
            className="bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/40 transition w-64"
          />
        </header>

        <main className="p-8 flex-1 overflow-y-auto">
          {/* Progress Bar Style Aligned with Dashboard Health Score */}
          <div className="bg-[#1e293b] rounded-xl border border-slate-700 p-6 mb-10 shadow-lg">
            <div className="flex justify-between items-end mb-4">
              <div className="flex items-center gap-3">
                <FiActivity className="text-amber-400 text-xl" />
                <h4 className="text-sm font-semibold text-white">System Resource Usage</h4>
              </div>
              <p className="text-lg font-mono text-amber-400 font-bold">42%</p>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
              <div className="bg-amber-500 h-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(245,158,11,0.5)]" style={{ width: `42%` }}></div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default SystemLogs;