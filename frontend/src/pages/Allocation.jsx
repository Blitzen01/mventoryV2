import React, { useState } from "react";
import Sidebar from "../api/sidebar.jsx";
import { 
  FiSearch, FiArrowLeft, FiChevronRight, FiChevronDown, 
  FiArrowRight, FiCheckCircle, FiUser, FiActivity, 
  FiClock, FiBox, FiTrendingUp, FiFileText
} from "react-icons/fi";

const AllocationLog = () => {
  const [search, setSearch] = useState("");
  const [expandedRow, setExpandedRow] = useState(null);
  const [limit, setLimit] = useState(10);

  const [logs] = useState([
    { id: 1, asset_tag: "MV-2026-001", item_name: "MacBook Pro M2", brand: "Apple", model: "A2779", previous_assignee: "Warehouse-Stock", new_assignee: "Ron Justin", allocated_by: "Admin_DeGuzman", allocation_date: "2026-03-10", asset_id: "ASSET_772" },
    { id: 2, asset_tag: "MV-2026-045", item_name: "Logitech MX Master 3S", brand: "Logitech", model: "MX-3S", previous_assignee: "Ron Justin", new_assignee: "IT-Department", allocated_by: "Sys_Admin", allocation_date: "2026-03-12", asset_id: "ASSET_910" }
  ]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex overflow-hidden">
      {/* SIDEBAR */}
      <aside className="w-64 bg-gray-900 border-r border-slate-700 flex-shrink-0 hidden md:flex flex-col">
        <Sidebar />
      </aside>

      {/* MAIN CONTAINER */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* TOPBAR - Exactly matching Dashboard */}
        <header className="bg-gray-900/80 backdrop-blur border-b border-slate-700 px-6 py-4 flex justify-between items-center sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <FiTrendingUp className="text-cyan-400 text-lg" />
            <h2 className="text-base font-semibold text-white tracking-tight">Movement Ledger</h2>
          </div>

          <div className="relative w-80">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
            <input
              type="text"
              placeholder="Search audit trail..."
              className="w-full bg-slate-800 border border-slate-600 rounded-xl px-4 py-2 pl-10 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 transition"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </header>

        {/* CONTENT */}
        <main className="p-8 flex-1 overflow-y-auto custom-scrollbar space-y-8">
          
          {/* HEADER ACTIONS - Matching Dashboard Style */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <p className="text-[10px] uppercase text-slate-500 font-black tracking-[0.2em]">System Audit</p>
              <h1 className="text-2xl font-black text-white mt-1">Allocation History</h1>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-xl text-sm border border-slate-700 transition">
                <FiFileText /> Generate Report
              </button>
              <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-xl text-sm border border-slate-700 transition">
                <FiArrowLeft /> Back
              </button>
            </div>
          </div>

          {/* METRICS GRID - Same layout as Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { label: "Total Movements", val: logs.length, sub: "Recorded Transfers", icon: <FiActivity />, color: "text-cyan-400" },
              { label: "Active Custodians", val: "12", sub: "Authorized Personnel", icon: <FiUser />, color: "text-indigo-400" },
              { label: "Last Sync", val: "Just Now", sub: "Real-time Auditing", icon: <FiClock />, color: "text-emerald-400" },
            ].map((card, i) => (
              <div key={i} className="bg-[#1e293b] rounded-xl border border-slate-800 p-5 shadow-lg relative overflow-hidden group hover:border-cyan-500/30 transition-all">
                <div className="flex items-start justify-between">
                   <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{card.label}</p>
                      <h3 className="text-2xl font-semibold mt-2 text-white">{card.val}</h3>
                      <p className="text-sm text-slate-500 mt-1">{card.sub}</p>
                   </div>
                   <div className={`bg-slate-800 border border-slate-700 rounded-2xl p-4 ${card.color}`}>
                     {card.icon}
                   </div>
                </div>
              </div>
            ))}
          </div>

          {/* LOG TABLE - Using the same Table UI as Dashboard's "Latest Transactions" */}
          <div className="bg-[#1e293b] rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
            <div className="bg-[#111827]/50 border-b border-slate-800 px-6 py-4 flex justify-between items-center">
              <h4 className="text-[10px] uppercase tracking-widest text-slate-400 font-bold flex items-center gap-2">
                <FiBox /> Asset Assignment Trail
              </h4>
              <select 
                className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1 text-[10px] font-black text-slate-400 outline-none focus:border-cyan-400 transition"
                value={limit}
                onChange={(e) => setLimit(e.target.value)}
              >
                <option value="10">SHOW 10</option>
                <option value="20">SHOW 20</option>
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-800 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-700">
                    <th className="px-6 py-4 w-12"></th>
                    <th className="px-6 py-4">Asset Details</th>
                    <th className="px-6 py-4">Transfer Path</th>
                    <th className="px-6 py-4">Authorized By</th>
                    <th className="px-6 py-4 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {logs.map((log) => (
                    <React.Fragment key={log.id}>
                      <tr 
                        onClick={() => setExpandedRow(expandedRow === log.id ? null : log.id)}
                        className={`hover:bg-slate-800/60 transition cursor-pointer ${expandedRow === log.id ? 'bg-slate-800/40' : ''}`}
                      >
                        <td className="px-6 py-4">
                          {expandedRow === log.id ? <FiChevronDown className="text-cyan-400" /> : <FiChevronRight className="text-slate-600" />}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <span className="text-sm font-semibold text-white uppercase tracking-tight">{log.item_name}</span>
                            <span className="text-[10px] font-mono text-slate-500">{log.asset_tag}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                           <div className="flex items-center gap-2">
                             <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 uppercase">{log.previous_assignee}</span>
                             <FiArrowRight className="text-cyan-500 text-xs" />
                             <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 uppercase">{log.new_assignee}</span>
                           </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] font-black tracking-tighter text-slate-300 uppercase flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center text-[8px]"><FiUser /></div>
                            {log.allocated_by}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right font-mono text-[10px] text-slate-500">
                          {log.allocation_date}
                        </td>
                      </tr>
                      {expandedRow === log.id && (
                        <tr className="bg-slate-900/50">
                          <td colSpan="5" className="px-12 py-6 border-l-2 border-cyan-500">
                            <div className="grid grid-cols-3 gap-4">
                              <div>
                                <p className="text-[9px] text-slate-500 uppercase font-black">Model Reference</p>
                                <p className="text-xs text-white mt-1">{log.brand} {log.model}</p>
                              </div>
                              <div>
                                <p className="text-[9px] text-slate-500 uppercase font-black">Audit ID</p>
                                <p className="text-xs text-indigo-400 mt-1 font-mono">{log.asset_id}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-[9px] text-slate-500 uppercase font-black">Integrity</p>
                                <div className="flex items-center justify-end gap-1 text-emerald-400 text-[10px] mt-1">
                                  <FiCheckCircle /> VERIFIED
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AllocationLog;