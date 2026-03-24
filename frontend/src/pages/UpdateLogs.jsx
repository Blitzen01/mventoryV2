import React from "react";
import Sidebar from "../api/sidebar.jsx";
import { FiRefreshCw, FiBox, FiArrowUp } from "react-icons/fi";

function UpdateLogs() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-sans flex">
      <aside className="w-64 bg-[#111827] border-r border-slate-800 flex-shrink-0 hidden md:flex flex-col">
        <Sidebar />
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="bg-[#111827] border-b border-slate-800 px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <FiRefreshCw className="text-emerald-400" /> Record Updates
          </h2>
          <input
            type="text"
            placeholder="Search updates..."
            className="bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/40 transition w-64"
          />
        </header>

        <main className="p-8 flex-1 overflow-y-auto">
           {/* Row item matching Dashboard style */}
           <div className="bg-[#1e293b] rounded-xl border border-slate-700 overflow-hidden shadow-xl">
             <div className="p-5 flex justify-between items-center hover:bg-slate-800/30 transition">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-500"><FiArrowUp /></div>
                  <div>
                    <p className="text-sm text-white font-medium">Stock Quantity Increased</p>
                    <p className="text-xs text-slate-500 font-mono">Ryzen 5 5600X: +10 units</p>
                  </div>
                </div>
                <span className="text-[10px] text-slate-500 uppercase">2 Hours Ago</span>
             </div>
           </div>
        </main>
      </div>
    </div>
  );
}

export default UpdateLogs;