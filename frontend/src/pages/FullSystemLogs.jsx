import React from "react";
import Sidebar from "../api/sidebar.jsx";
import { FiLayers, FiSearch, FiFileText } from "react-icons/fi";

function FullSystemLogs() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-sans flex">
      <aside className="w-64 bg-[#111827] border-r border-slate-800 flex-shrink-0 hidden md:flex flex-col">
        <Sidebar />
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="bg-[#111827] border-b border-slate-800 px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <FiLayers className="text-indigo-400" /> Full System Audit
          </h2>
          <input
            type="text"
            placeholder="Search all records..."
            className="bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/40 transition w-64"
          />
        </header>

        <main className="p-8 flex-1 overflow-y-auto">
          <div className="bg-[#1e293b] rounded-xl border border-slate-700 overflow-hidden shadow-xl">
            <div className="bg-[#111827]/50 border-b border-slate-700 px-6 py-4 flex justify-between items-center">
              <h4 className="text-[10px] uppercase tracking-widest text-slate-400 font-bold flex items-center gap-2">
                <FiFileText /> Master Audit Trail
              </h4>
            </div>
            {/* Log tables go here using the same divide-y divide-slate-800 pattern */}
            <div className="p-8 text-center text-slate-500 text-xs">
              Waiting for backend data stream...
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default FullSystemLogs;