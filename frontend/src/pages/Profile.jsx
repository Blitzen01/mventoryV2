import React from "react";
import Sidebar from "../api/sidebar.jsx";
import { 
  FiUser, FiMail, FiShield, FiMapPin, FiCalendar, 
  FiEdit2, FiServer, FiActivity, FiClock,
  FiPlusCircle, FiRefreshCw, FiArchive, FiCpu, FiHardDrive,
  FiTerminal, FiChevronRight
} from "react-icons/fi";

const Profile = () => {
  const userData = {
    name: "Ron Justin De Guzman",
    role: "IT Staff / System Developer",
    email: "ronjustin@mventory.sys",
    location: "Tanza, Cavite, PH",
    joined: "November 2025",
    specialization: "Full-Stack Development (PHP/JS)",
    stats: [
      { label: "Assets Registered", count: "142", icon: <FiServer className="text-cyan-400" /> },
      { label: "Stock Audits", count: "24", icon: <FiRefreshCw className="text-emerald-400" /> },
      { label: "Security Level", count: "Admin", icon: <FiShield className="text-rose-400" /> },
    ]
  };

  const inventoryLogs = [
    { id: 1, action: "Asset Tagging", desc: "Assigned #MV-2026-088 to Engineering Dept", time: "10 mins ago" },
    { id: 2, action: "Condition Update", desc: "Updated #MV-2026-001 to REPAIR", time: "3 hours ago" },
    { id: 3, action: "Bulk Import", desc: "Imported 15 generic peripherals", time: "Yesterday" },
    { id: 4, action: "Node Audit", desc: "Verified 42 active nodes in Tanza HQ", time: "2 days ago" },
  ];

  const recentAssets = [
    { id: "MV-2026-090", name: "Ryzen 5 5600G Workstation", category: "Desktop", status: "Good" },
    { id: "MV-2026-091", name: "Logitech G304 Wireless", category: "Peripheral", status: "New" },
    { id: "MV-2026-092", name: "Dell UltraSharp 24\"", category: "Monitor", status: "Good" },
  ];

  return (
    <div className="flex h-screen bg-slate-900 text-slate-200 font-sans overflow-hidden">
      <aside className="w-64 bg-gray-900 border-r border-slate-700 flex-shrink-0 hidden md:flex flex-col">
        <Sidebar />
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* TOPBAR */}
        <header className="h-16 bg-gray-900/80 backdrop-blur border-b border-slate-700 px-6 flex justify-between items-center shrink-0 z-20">
          <div className="flex items-center gap-4">
            <div className="bg-cyan-500/10 p-2 rounded-lg">
              <FiUser className="text-cyan-400 text-lg" />
            </div>
            <div>
              <h2 className="text-xs font-black text-white uppercase tracking-widest">Personnel Identity</h2>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-tighter">Auth_Session: Active</span>
              </div>
            </div>
          </div>
          <button className="bg-slate-800 hover:bg-cyan-600 hover:text-white text-slate-300 px-4 py-2 rounded-xl text-[10px] font-black uppercase border border-slate-700 transition-all flex items-center gap-2 group shadow-lg">
            <FiEdit2 size={12} className="group-hover:rotate-12 transition-transform" /> Modify Profile
          </button>
        </header>

        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-6xl mx-auto space-y-8">
            
            {/* HERO SECTION */}
            <div className="relative bg-[#1e293b] rounded-3xl border border-slate-700 shadow-2xl overflow-hidden">
              <div className="h-32 bg-gradient-to-r from-cyan-900/60 via-slate-800 to-indigo-900/40 relative">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
              </div>
              <div className="px-8 pb-8 flex flex-col md:flex-row items-end gap-6 -mt-12 relative z-10">
                <div className="w-32 h-32 rounded-3xl bg-slate-900 border-4 border-[#1e293b] flex items-center justify-center shadow-2xl text-slate-700 relative group overflow-hidden">
                  <FiUser size={60} className="group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="flex-1 pb-2">
                  <div className="flex items-center gap-3">
                    <h3 className="text-2xl font-black text-white tracking-tight">{userData.name}</h3>
                    <span className="bg-cyan-500/10 text-cyan-400 text-[8px] font-black px-2 py-0.5 rounded border border-cyan-500/20 uppercase">Verified Staff</span>
                  </div>
                  <p className="text-slate-500 font-bold text-[10px] mt-1 flex items-center gap-2 uppercase tracking-widest">
                    <FiTerminal className="text-cyan-500" /> {userData.role}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                
                {/* METRICS GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {userData.stats.map((stat, i) => (
                    <div key={i} className="bg-slate-800/40 backdrop-blur border border-slate-700 p-6 rounded-2xl hover:border-cyan-500/30 transition-all group shadow-xl">
                      <div className="text-2xl mb-4 p-3 bg-slate-900 rounded-xl w-fit border border-slate-700 group-hover:scale-110 transition-transform">{stat.icon}</div>
                      <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">{stat.label}</p>
                      <p className="text-2xl font-bold text-white mt-1">{stat.count}</p>
                    </div>
                  ))}
                </div>

                {/* RECENT ASSETS */}
                <div className="bg-[#1e293b] rounded-2xl border border-slate-700 shadow-xl overflow-hidden">
                  <div className="bg-slate-800/50 border-b border-slate-700 px-6 py-4 flex justify-between items-center">
                    <h4 className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-black flex items-center gap-2">
                      <FiHardDrive className="text-cyan-400" /> Asset Registry Activity
                    </h4>
                    <button className="text-[9px] font-black text-cyan-400 uppercase hover:underline">View All</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-slate-900 text-[9px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-700">
                          <th className="px-8 py-4">Serial Number</th>
                          <th className="px-6 py-4">Hardware Profile</th>
                          <th className="px-6 py-4">Category</th>
                          <th className="px-8 py-4 text-right">Operational Status</th>
                        </tr>
                      </thead>
                      <tbody className="text-xs divide-y divide-slate-700/50">
                        {recentAssets.map((asset) => (
                          <tr key={asset.id} className="hover:bg-cyan-500/5 transition-colors group">
                            <td className="px-8 py-5 font-mono text-cyan-400 text-[10px] font-bold">{asset.id}</td>
                            <td className="px-6 py-5 font-bold text-slate-200">{asset.name}</td>
                            <td className="px-6 py-5 text-slate-500 font-semibold">{asset.category}</td>
                            <td className="px-8 py-5 text-right">
                              <span className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-[9px] font-black border border-emerald-500/20 uppercase">
                                {asset.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* AUTHENTICATION & TECH INFO */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-[#1e293b] rounded-2xl border border-slate-700 p-6 space-y-6">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 border-b border-slate-700 pb-3">
                      <FiShield className="text-rose-500" /> Access Protocol
                    </h4>
                    <div className="space-y-4">
                       {[
                         { icon: <FiMail />, label: "Encrypted Mail", val: userData.email },
                         { icon: <FiMapPin />, label: "Assigned Node", val: userData.location },
                         { icon: <FiCalendar />, label: "Joined Cluster", val: userData.joined }
                       ].map((item, idx) => (
                         <div key={idx} className="flex items-center gap-4 group">
                           <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 text-slate-500 group-hover:text-cyan-400 transition-colors">{item.icon}</div>
                           <div>
                             <p className="text-[8px] font-black text-slate-600 uppercase tracking-tighter">{item.label}</p>
                             <p className="text-xs text-slate-300 font-bold">{item.val}</p>
                           </div>
                         </div>
                       ))}
                    </div>
                  </div>

                  <div className="bg-[#1e293b] rounded-2xl border border-slate-700 p-6 space-y-6">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 border-b border-slate-700 pb-3">
                      <FiActivity className="text-indigo-400" /> Stack Specialization
                    </h4>
                    <div className="space-y-4">
                      <p className="text-xs text-slate-400 italic bg-slate-900/50 p-3 rounded-xl border border-slate-800 leading-relaxed font-medium">
                        "{userData.specialization}"
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {["PHP 8.x", "MySQL", "React 18", "TailwindCSS"].map(tech => (
                          <span key={tech} className="bg-slate-800 text-cyan-400 border border-slate-700 px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-tight">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SIDEBAR LOGS */}
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-[#1e293b] rounded-2xl border border-slate-700 shadow-xl flex flex-col overflow-hidden">
                  <div className="bg-slate-800/50 border-b border-slate-700 px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FiClock className="text-amber-500 animate-pulse" />
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Action Ledger</h4>
                    </div>
                    <FiChevronRight className="text-slate-600" />
                  </div>
                  <div className="p-6 space-y-6 relative">
                    <div className="absolute left-[33px] top-8 bottom-8 w-[1px] bg-slate-700/50"></div>
                    {inventoryLogs.map((log) => (
                      <div key={log.id} className="relative flex gap-4 items-start group cursor-default">
                        <div className="z-10 w-4 h-4 rounded-full bg-slate-900 border-2 border-slate-700 flex items-center justify-center group-hover:border-cyan-500 transition-all mt-1 shadow-lg shadow-black/40">
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-cyan-500 transition-colors"></div>
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[9px] font-black text-cyan-500 uppercase tracking-tighter">{log.time}</span>
                          </div>
                          <p className="text-[11px] font-bold text-slate-200 leading-tight mb-0.5">{log.action}</p>
                          <p className="text-[10px] text-slate-500 font-medium leading-snug">{log.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SYSTEM HEALTH */}
                <div className="bg-gradient-to-br from-[#1e293b] to-slate-900 rounded-2xl border border-slate-700 p-6 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5">
                    <FiCpu size={80} />
                  </div>
                  <h4 className="text-[10px] uppercase tracking-widest text-slate-400 font-black mb-6 flex items-center gap-2">
                    <FiCpu className="text-emerald-400" /> Resource Monitoring
                  </h4>
                  <div className="space-y-5">
                    {[
                      { label: "Storage Capacity", val: 42, color: "bg-cyan-500" },
                      { label: "Query Latency", val: 12, color: "bg-emerald-500" }
                    ].map((metric, i) => (
                      <div key={i}>
                        <div className="flex justify-between text-[9px] font-black mb-2">
                          <span className="text-slate-500 uppercase tracking-widest">{metric.label}</span>
                          <span className="text-white">{metric.val}%</span>
                        </div>
                        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700/50 p-[1px]">
                          <div className={`h-full ${metric.color} rounded-full transition-all duration-1000`} style={{ width: `${metric.val}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <footer className="bg-gray-900 border-t border-slate-700 py-3 text-center">
           <p className="text-slate-600 text-[9px] uppercase tracking-[0.4em] font-black flex items-center justify-center gap-2">
             <FiShield className="text-cyan-900" /> Identity Authenticated &bull; MVentory v2.1.0-Stable
           </p>
        </footer>
      </div>
    </div>
  );
};

export default Profile;