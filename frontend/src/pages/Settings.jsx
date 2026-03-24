import React, { useState } from "react";
import Sidebar from "../api/sidebar.jsx"; 
import { 
  FiSettings, FiDatabase, FiShield, FiBell, FiBox, 
  FiSave, FiUploadCloud, FiChevronRight, FiLayout,
  FiActivity, FiTrash2, FiDownload, FiCheckCircle
} from "react-icons/fi";

function SystemSettings() {
  const [activeTab, setActiveTab] = useState("general");
  const [isSaving, setIsSaving] = useState(false);
  const [rotationEnabled, setRotationEnabled] = useState(false);

  const navItems = [
    { id: 'general', label: 'General', icon: <FiLayout /> },
    { id: 'inventory', label: 'Inventory Logic', icon: <FiBox /> },
    { id: 'alerts', label: 'Notifications', icon: <FiBell /> },
    { id: 'security', label: 'Security Protocols', icon: <FiShield /> },
    { id: 'backup', label: 'Database & Sync', icon: <FiDatabase /> },
  ];

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-300 font-sans flex overflow-hidden">
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#111827] border-r border-slate-800 flex-shrink-0 hidden md:flex flex-col">
        <Sidebar />
      </aside>

      {/* MAIN CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOPBAR */}
        <header className="bg-[#111827]/80 backdrop-blur-md border-b border-slate-800 px-8 py-4 flex justify-between items-center sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <div className="bg-cyan-500/10 p-2.5 rounded-xl border border-cyan-500/20">
              <FiSettings className="text-cyan-400" size={20} />
            </div>
            <div>
              <h2 className="text-sm font-black text-white uppercase tracking-[0.2em]">System Configuration</h2>
              <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">Global Parameters &bull; v2.4.0</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {isSaving && (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
                <span className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">
                  Syncing Node...
                </span>
              </div>
            )}
            <button 
              onClick={handleSave}
              className="bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all flex items-center gap-2 shadow-lg shadow-cyan-900/20 active:scale-95 border border-cyan-400/30"
            >
              <FiSave size={14} /> Commit Changes
            </button>
          </div>
        </header>

        {/* CONTENT AREA */}
        <main className="p-8 flex-1 overflow-y-auto custom-scrollbar">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10">
            
            {/* SUB-NAVIGATION */}
            <aside className="w-full lg:w-72 shrink-0">
              <p className="text-[10px] uppercase text-slate-500 font-black tracking-[0.3em] mb-6 ml-2">Control Panels</p>
              <nav className="space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl text-xs font-bold transition-all duration-300 group border
                      ${activeTab === item.id 
                        ? 'bg-[#1e293b] text-white border-slate-700 shadow-2xl translate-x-1' 
                        : 'text-slate-500 border-transparent hover:bg-slate-800/40 hover:text-slate-300'}`}
                  >
                    <div className="flex items-center gap-4">
                      <span className={`text-lg ${activeTab === item.id ? 'text-cyan-400' : 'text-slate-600 group-hover:text-slate-400'}`}>
                        {item.icon}
                      </span>
                      <span className="uppercase tracking-widest text-[10px]">{item.label}</span>
                    </div>
                    {activeTab === item.id && <FiCheckCircle size={14} className="text-cyan-500" />}
                  </button>
                ))}
              </nav>
            </aside>

            {/* SETTINGS PANELS */}
            <section className="flex-1 min-w-0">
              <div className="bg-[#1e293b] rounded-3xl border border-slate-700 shadow-2xl overflow-hidden flex flex-col">
                <div className="p-10 min-h-[500px]">
                  
                  {/* GENERAL TAB */}
                  {activeTab === 'general' && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div>
                        <h3 className="text-xl font-black text-white tracking-tight uppercase">Application Identity</h3>
                        <p className="text-xs text-slate-500 mt-2 font-medium">Core branding and visual identifiers for the MVentory instance.</p>
                      </div>
                      <div className="space-y-8 max-w-2xl">
                        <div className="space-y-3">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">System Nomenclature</label>
                          <input type="text" defaultValue="M VENTORY PRO" className="w-full bg-[#0f172a] border border-slate-700 rounded-2xl px-5 py-4 text-slate-200 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/50 transition-all uppercase tracking-widest" />
                        </div>
                        <div className="space-y-3">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Core Branding</label>
                          <div className="flex items-center gap-8 p-6 bg-[#0f172a] border border-slate-700 rounded-2xl">
                            <div className="w-20 h-20 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center shadow-inner group overflow-hidden relative">
                              <FiActivity className="text-cyan-400 group-hover:scale-110 transition-transform" size={32} />
                            </div>
                            <div className="space-y-3">
                              <label className="cursor-pointer inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest bg-cyan-500/10 text-cyan-400 px-4 py-2 rounded-lg border border-cyan-500/20 hover:bg-cyan-500 hover:text-white transition-all">
                                <FiUploadCloud size={16} /> <span>Replace Asset</span> <input type="file" className="hidden" />
                              </label>
                              <p className="text-[10px] text-slate-600 font-bold uppercase tracking-tighter">Vector-based SVG or High-res PNG &bull; Max 2MB</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* INVENTORY TAB */}
                  {activeTab === 'inventory' && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div>
                        <h3 className="text-xl font-black text-white tracking-tight uppercase">Threshold Logic</h3>
                        <p className="text-xs text-slate-500 mt-2 font-medium">Define automated triggers for asset lifecycle management.</p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl">
                        <div className="space-y-3">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Stock Warning Delta</label>
                          <div className="relative">
                            <input type="number" defaultValue="15" className="w-full bg-[#0f172a] border border-slate-700 rounded-2xl px-5 py-4 text-slate-200 text-sm font-bold outline-none focus:ring-2 focus:ring-cyan-500/20" />
                            <span className="absolute right-5 top-1/2 -translate-y-1/2 text-[9px] font-black text-slate-600 uppercase tracking-widest">Units</span>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Localization (Currency)</label>
                          <select className="w-full bg-[#0f172a] border border-slate-700 rounded-2xl px-5 py-4 text-slate-200 text-sm font-bold outline-none focus:ring-2 focus:ring-cyan-500/20 appearance-none">
                            <option>PHP (₱) - Philippines</option>
                            <option>USD ($) - International</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* NOTIFICATIONS TAB */}
                  {activeTab === 'alerts' && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div>
                        <h3 className="text-xl font-black text-white tracking-tight uppercase">Signal Routing</h3>
                        <p className="text-xs text-slate-500 mt-2 font-medium">Configure alert distribution across active system nodes.</p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {['Email on Depletion', 'System Push Alerts', 'Persistent Event Logs', 'Diagnostic Reports'].map((label) => (
                          <label key={label} className="flex items-center justify-between p-5 bg-[#0f172a] border border-slate-700 rounded-2xl cursor-pointer hover:border-slate-500 transition-all group">
                            <span className="text-[11px] font-bold text-slate-400 group-hover:text-slate-200 uppercase tracking-widest">{label}</span>
                            <input type="checkbox" defaultChecked className="w-5 h-5 rounded-lg border-slate-700 bg-slate-800 text-cyan-500 focus:ring-cyan-500/20" />
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SECURITY TAB */}
                  {activeTab === 'security' && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div>
                        <h3 className="text-xl font-black text-white tracking-tight uppercase">Security Protocols</h3>
                        <p className="text-xs text-slate-500 mt-2 font-medium">Hardening measures for session integrity and personnel auth.</p>
                      </div>
                      <div className="space-y-6 max-w-2xl">
                        <div className="flex items-center justify-between p-6 bg-[#0f172a] border border-slate-700 rounded-2xl">
                          <div>
                            <p className="text-[11px] font-black text-slate-200 uppercase tracking-widest">Enforced Rotation</p>
                            <p className="text-[10px] text-slate-500 font-bold mt-1 uppercase">Cycles password requirement every 90 days.</p>
                          </div>
                          <button 
                            onClick={() => setRotationEnabled(!rotationEnabled)}
                            className={`w-12 h-6 rounded-full relative transition-all duration-300 ${rotationEnabled ? 'bg-cyan-500' : 'bg-slate-700'}`}
                          >
                            <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all duration-300 ${rotationEnabled ? 'left-7' : 'left-1'}`}></div>
                          </button>
                        </div>
                        <div className="space-y-3">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Personnel Session TTL</label>
                          <select className="w-full bg-[#0f172a] border border-slate-700 rounded-2xl px-5 py-4 text-slate-200 text-sm font-bold outline-none focus:ring-2 focus:ring-cyan-500/20 appearance-none">
                            <option>30 Minute Inactivity</option>
                            <option>1 Hour Inactivity</option>
                            <option>Full Shift (8 Hours)</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* DATABASE TAB */}
                  {activeTab === 'backup' && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div>
                        <h3 className="text-xl font-black text-white tracking-tight uppercase">Maintenance & Vault</h3>
                        <p className="text-xs text-slate-500 mt-2 font-medium">Critical database operations and archival procedures.</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <button className="flex flex-col items-start p-8 bg-[#0f172a] border border-slate-700 rounded-3xl hover:border-cyan-500/50 transition-all group shadow-inner">
                          <div className="bg-cyan-500/10 p-4 rounded-2xl border border-cyan-500/20 mb-6 group-hover:scale-110 transition-transform">
                            <FiDownload className="text-cyan-400" size={28} />
                          </div>
                          <span className="text-xs font-black text-white uppercase tracking-[0.2em]">Generate SQL Dump</span>
                          <span className="text-[10px] text-slate-500 font-bold uppercase mt-2">Full schema + data archive</span>
                        </button>
                        <button className="flex flex-col items-start p-8 bg-[#0f172a] border border-slate-700 rounded-3xl hover:border-rose-500/50 transition-all group shadow-inner">
                          <div className="bg-rose-500/10 p-4 rounded-2xl border border-rose-500/20 mb-6 group-hover:scale-110 transition-transform">
                            <FiTrash2 className="text-rose-500" size={28} />
                          </div>
                          <span className="text-xs font-black text-white uppercase tracking-[0.2em]">Purge Audit Logs</span>
                          <span className="text-[10px] text-slate-500 font-bold uppercase mt-2">Prune records &gt; 180 days</span>
                        </button>
                      </div>
                    </div>
                  )}

                </div>
                
                {/* STATUS BAR */}
                <div className="mt-auto bg-slate-900/50 border-t border-slate-700 px-10 py-5 flex justify-between items-center">
                    <p className="text-[10px] text-slate-600 font-black uppercase tracking-widest flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                      Local Config Synchronized
                    </p>
                    <p className="text-[9px] text-slate-600 font-bold uppercase">
                      Node: Tanza-HQ-Main &bull; Last Audit: 2026-03-24
                    </p>
                </div>
              </div>
            </section>
          </div>
        </main>

        <footer className="bg-[#111827] border-t border-slate-800 py-4 text-center">
          <p className="text-slate-700 text-[10px] uppercase tracking-[0.6em] font-black">
            Asset Management Protocol &bull; Secure Environment
          </p>
        </footer>
      </div>
    </div>
  );
}

export default SystemSettings;