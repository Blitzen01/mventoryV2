import React, { useEffect, useState } from "react";
import Sidebar from "../api/sidebar.jsx";
import { AddAssetModal } from "../components/overlays/InventoryModals.jsx";
import { 
  FiUsers, FiBox, FiAlertCircle, FiActivity, FiPlus, 
  FiFileText, FiClock, FiZap, FiCpu, FiPieChart, FiBarChart2, 
  FiSearch, FiTrash2, FiTrendingUp, FiRefreshCw, FiMonitor
} from "react-icons/fi";

import { FaPesoSign } from "react-icons/fa6";

function Dashboard() {
  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      navigate("/"); // redirect to login
    }
  }, []);
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [data, setData] = useState({
    total_users: 0,
    online_count: 0,
    total_items: 0,
    total_value: 0,
    low_stock_count: 0,
    damaged_count: 0,
    damage_loss: 0,
    stock_health_percent: 0,
  });

  const categories = [
    { name: "PC Hardware", count: 45, color: "bg-cyan-500", icon: <FiCpu /> },
    { name: "Peripherals", count: 88, color: "bg-indigo-500", icon: <FiMonitor /> },
    { name: "Networking", count: 12, color: "bg-emerald-500", icon: <FiActivity /> },
    { name: "Storage", count: 34, color: "bg-amber-500", icon: <FiBox /> },
  ];

  const activities = [
    { user: "Admin_Ron", action: "Asset Allocation", target: "RTX 3060", time: "2m ago", status: "success" },
    { user: "Staff_User", action: "Damage Report", target: "Monitor G24", time: "15m ago", status: "warning" },
    { user: "System", action: "Node Sync", target: "Tanza_S1", time: "1h ago", status: "success" },
  ];

  useEffect(() => {
    fetch("http://localhost/api/dashboard.php")
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => console.error("Error fetching dashboard data:", err));
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex overflow-hidden">
      {/* SIDEBAR */}
      <aside className="w-64 bg-gray-900 border-r border-slate-700 flex-shrink-0 hidden md:flex flex-col">
        <Sidebar />
      </aside>

      {/* MAIN CONTAINER */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* TOPBAR */}
        <header className="bg-gray-900/80 backdrop-blur border-b border-slate-700 px-6 py-4 flex justify-between items-center sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <FiActivity className="text-cyan-400 text-lg" />
            <h2 className="text-base font-semibold text-white tracking-tight">
              System Overview
            </h2>
          </div>

          <div className="relative w-80">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-slate-800 border border-slate-600 rounded-xl px-4 py-2 pl-10 text-sm
              text-slate-200 placeholder:text-slate-500
              focus:outline-none focus:ring-2 focus:ring-cyan-500/40 transition"
            />
          </div>
        </header>

        {/* CONTENT */}
        <main className="p-8 flex-1 overflow-y-auto custom-scrollbar space-y-8">
          
          {/* HEADER ACTIONS */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <p className="text-[10px] uppercase text-slate-500 font-black tracking-[0.2em]">Inventory Analytics</p>
              <h1 className="text-2xl font-black text-white mt-1">Real-time Metrics</h1>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-xl text-sm border border-slate-700 transition">
                <FiFileText /> Export
              </button>

              <button 
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-white px-5 py-2.5 rounded-xl text-sm transition"
              >
                <FiPlus /> New Asset
              </button>
            </div>
          </div>

          {/* METRICS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { label: "Online Personnel", val: data.online_count, sub: `Of ${data.total_users} Total`, icon: <FiUsers />, color: "text-cyan-400" },
              { label: "Active Inventory", val: data.total_items, sub: "Units Registered", icon: <FiBox />, color: "text-indigo-400" },
              { label: "Total Asset Value", val: `₱${Number(data.total_value).toLocaleString()}`, sub: "Live Evaluation", icon: <FaPesoSign />, color: "text-emerald-400" },,
              { label: "Low Stock Items", val: data.low_stock_count, sub: "Action Required", icon: <FiAlertCircle />, color: data.low_stock_count > 0 ? "text-amber-400" : "text-slate-500" },
            ].map((card, i) => (
              <div key={i} className="bg-[#1e293b] rounded-xl border border-slate-800 p-5 shadow-lg relative overflow-hidden group hover:border-cyan-500/30 transition-all">
                <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5 relative overflow-hidden hover:border-cyan-500/30 transition">{card.icon}</div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    {card.label}
                  </p>
                  <h3 className="text-2xl font-semibold mt-2 text-white">
                    {card.val}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    {card.sub}
                  </p>
              </div>
            ))}
          </div>

          {/* MIDDLE SECTION: DAMAGE CONTROL & ALLOCATION */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-[#1e293b] to-[#1e293b]/50 rounded-2xl border border-slate-800 p-6 relative overflow-hidden group">
               <FiTrash2 className="absolute -right-4 -top-4 text-8xl text-rose-500/5 rotate-12" />
               <div className="flex items-center gap-3 mb-4">
                  <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><FiAlertCircle className="text-rose-500 text-xl" /></div>
                  <h4 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                    <FiAlertCircle className="text-rose-400" />
                    Damage Control
                  </h4>
               </div>
               <div className="grid grid-cols-2 gap-4 relative z-10">
                  <div>
                    <p className="text-[9px] text-slate-500 uppercase font-black">Damaged Units</p>
                    <p className="text-2xl font-bold text-white">{data.damaged_count}</p>
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-500 uppercase font-black">Financial Loss</p>
                    <p className="text-2xl font-bold text-rose-500">₱{Number(data.damage_loss).toLocaleString()}</p>
                  </div>
               </div>
            </div>

            <div className="md:col-span-2 bg-[#1e293b] rounded-2xl border border-slate-800 p-6 relative overflow-hidden">
               <div className="flex justify-between items-center mb-6">
                  <h4 className="text-[11px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                    <FiTrendingUp className="text-cyan-400" /> System Allocation Trend
                  </h4>
                  <span className="text-[10px] text-slate-500 font-mono">NODE_TANZA_PH</span>
               </div>
               <div className="flex items-end justify-between h-24 gap-3">
                  {[40, 70, 45, 90, 65, 80, 30, 95, 55, 85].map((h, i) => (
                    <div key={i} className="flex-1 bg-slate-700 rounded-md overflow-hidden">
                      <div
                        className="bg-cyan-500/70 hover:bg-cyan-400 transition-all duration-500"
                        style={{ height: `${h}%` }}
                      ></div>
                    </div>
                  ))}
                </div>
            </div>
          </div>

          {/* LOWER SECTION: DISTRIBUTION & LOGS */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Category Distribution */}
            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
               <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-6">Asset Distribution</h4>
               <div className="space-y-5">
                  {categories.map((cat, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-[10px] font-black mb-1.5 uppercase text-slate-400">
                        <span className="flex items-center gap-2">{cat.icon} {cat.name}</span>
                        <span className="text-white">{cat.count} Units</span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className={`${cat.color} h-full transition-all duration-1000`} style={{ width: `${(cat.count/120)*100}%` }}></div>
                      </div>
                    </div>
                  ))}
               </div>
               <div className="mt-8 pt-6 border-t border-slate-800 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <FiRefreshCw className="text-[10px] animate-spin" />
                    <span className="text-[9px] font-black uppercase tracking-tighter">Auto-Syncing</span>
                  </div>
                  <div className="text-[10px] font-black text-white">{data.stock_health_percent}% Health</div>
               </div>
            </div>

            {/* Latest Transactions Table */}
            <div className="lg:col-span-2 bg-[#1e293b] rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
              <div className="bg-[#111827]/50 border-b border-slate-800 px-6 py-4 flex justify-between items-center">
                <h4 className="text-[10px] uppercase tracking-widest text-slate-400 font-bold flex items-center gap-2">
                  <FiClock /> Latest Transactions
                </h4>
                <button className="text-[10px] text-cyan-400 font-bold hover:underline">VIEW FULL LOG</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-800 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-700">
                      <th className="px-6 py-4">Asset</th>
                      <th className="px-6 py-4 text-center">Category</th>
                      <th className="px-6 py-4 text-center">Status</th>
                      <th className="px-6 py-4 text-right">Activity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {[
                      { name: "Ryzen 5 5600G", cat: "Processor", status: "In Stock", time: "2m ago", color: "text-emerald-400" },
                      { name: "GTX 1660 Super", cat: "GPU", status: "Low Stock", time: "1h ago", color: "text-amber-400" },
                      { name: "Keychron K2 V2", cat: "Peripheral", status: "Damaged", time: "5h ago", color: "text-rose-400" },
                    ].map((item, i) => (
                      <tr className="hover:bg-slate-800/60 transition">
                        <td className="px-6 py-4">
                          <span className="text-sm font-semibold text-white uppercase tracking-tight">{item.name}</span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-500 uppercase">{item.cat}</span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className={`text-[10px] font-black tracking-tighter ${item.color}`}>{item.status.toUpperCase()}</span>
                        </td>
                        <td className="px-6 py-4 text-right font-mono text-[10px] text-slate-600 group-hover:text-slate-400 transition-colors">{item.time.toUpperCase()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>

      <AddAssetModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        categories={["Processor", "GPU", "Peripheral", "Networking"]}
      />
    </div>
  );
}

export default Dashboard;