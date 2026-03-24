import React, { useState } from "react";
import Sidebar from "../api/sidebar.jsx";
import { FiShield, FiClock, FiUser, FiActivity } from "react-icons/fi";

function SecurityLogs() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-sans flex">
      <aside className="w-64 bg-[#111827] border-r border-slate-800 flex-shrink-0 hidden md:flex flex-col">
        <Sidebar />
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="bg-[#111827] border-b border-slate-800 px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <FiShield className="text-cyan-400" /> Security Logs
          </h2>
          <input
            type="text"
            placeholder="Search access logs..."
            className="bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/40 transition w-64"
          />
        </header>

        <main className="p-8 flex-1 overflow-y-auto">
          <div className="bg-[#1e293b] rounded-xl border border-slate-700 overflow-hidden shadow-xl">
            <div className="bg-[#111827]/50 border-b border-slate-700 px-6 py-4 flex justify-between items-center">
              <h4 className="text-[10px] uppercase tracking-widest text-slate-400 font-bold flex items-center gap-2">
                <FiClock /> Authentication History
              </h4>
            </div>
            <div className="divide-y divide-slate-800">
              <div className="p-5 flex justify-between items-center hover:bg-slate-800/30 transition">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-500"><FiUser /></div>
                  <div>
                    <p className="text-sm text-white font-medium">Admin Login Successful</p>
                    <p className="text-xs text-slate-500 font-mono">User: Ron Justin • IP: 192.168.1.1</p>
                  </div>
                </div>
                <span className="text-[10px] text-slate-500 uppercase">Just Now</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default SecurityLogs;