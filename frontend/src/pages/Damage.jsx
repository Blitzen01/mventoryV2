import React, { useState, useMemo } from "react";
import Sidebar from "../api/sidebar.jsx";
import { 
  FiSearch, FiArrowLeft, FiCheck, FiAlertTriangle, 
  FiX, FiClock, FiTool, FiFileText, FiActivity, FiTrash2
} from "react-icons/fi";

const DamageLog = () => {
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [newStatus, setNewStatus] = useState("GOOD");
  const [actionRemarks, setActionRemarks] = useState("");
  
  const [damagedAssets, setDamagedAssets] = useState([
    { id: 1, asset_id: "MV-2026-001", item_name: "MacBook Pro M2", brand: "Apple", model: "A2779", condition_status: "DAMAGED", assigned_to: "Ron Justin", specs: "16GB RAM, 512GB SSD", history: [{ date: "2026-03-10", action: "Reported Damage", note: "Screen flickering detected." }] },
    { id: 2, asset_id: "MV-2026-045", item_name: "Logitech MX Master 3S", brand: "Logitech", model: "MX-3S", condition_status: "DISPOSAL", assigned_to: "IT-Dept", specs: "Bluetooth/Logi Bolt", history: [{ date: "2026-03-12", action: "Final Inspection", note: "Board corrosion found." }] }
  ]);

  const filteredAssets = useMemo(() => {
    return damagedAssets.filter(asset => 
      asset.item_name.toLowerCase().includes(search.toLowerCase()) ||
      asset.asset_id.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, damagedAssets]);

  const handleUpdateStatus = () => {
    if (!selectedAsset) return;
    const newLog = {
      date: new Date().toISOString().split('T')[0],
      action: `Status changed to ${newStatus}`,
      note: actionRemarks || "No additional notes provided."
    };
    setDamagedAssets(prev => prev.map(item => 
      item.id === selectedAsset.id 
        ? { ...item, condition_status: newStatus, history: [newLog, ...item.history] } 
        : item
    ));
    setIsModalOpen(false);
    setSelectedAsset(null);
    setActionRemarks("");
  };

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
            <FiAlertTriangle className="text-rose-500 text-lg" />
            <h2 className="text-base font-semibold text-white tracking-tight">Maintenance Ledger</h2>
          </div>

          <div className="relative w-80">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
            <input
              type="text"
              placeholder="Search by ID or Asset..."
              className="w-full bg-slate-800 border border-slate-600 rounded-xl px-4 py-2 pl-10 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500/40 transition"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </header>

        {/* CONTENT */}
        <main className="p-8 flex-1 overflow-y-auto custom-scrollbar space-y-8">
          
          {/* HEADER ACTIONS */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <p className="text-[10px] uppercase text-slate-500 font-black tracking-[0.2em]">Asset Control</p>
              <h1 className="text-2xl font-black text-white mt-1">Damage & Resolution</h1>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-xl text-sm border border-slate-700 transition">
                <FiFileText /> Export Logs
              </button>
              <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-xl text-sm border border-slate-700 transition">
                <FiArrowLeft /> Dashboard
              </button>
            </div>
          </div>

          {/* METRICS GRID - Aligned with Dashboard Style */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { label: "Active Damages", val: damagedAssets.length, sub: "Units Faulty", icon: <FiAlertTriangle />, color: "text-rose-400" },
              { label: "Pending Repair", val: "0", sub: "Awaiting Tech", icon: <FiTool />, color: "text-amber-400" },
              { label: "Resolved Today", val: "0", sub: "Back to Stock", icon: <FiActivity />, color: "text-emerald-400" },
            ].map((card, i) => (
              <div key={i} className="bg-[#1e293b] rounded-xl border border-slate-800 p-5 shadow-lg relative overflow-hidden group hover:border-rose-500/30 transition-all">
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

          {/* REGISTRY TABLE */}
          <div className="bg-[#1e293b] rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
            <div className="bg-[#111827]/50 border-b border-slate-800 px-6 py-4">
              <h4 className="text-[10px] uppercase tracking-widest text-slate-400 font-bold flex items-center gap-2">
                <FiTool /> Asset Damage Registry
              </h4>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-800 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-700">
                    <th className="px-6 py-4">System ID</th>
                    <th className="px-6 py-4">Asset Details</th>
                    <th className="px-6 py-4">Current Condition</th>
                    <th className="px-6 py-4 text-center">Resolve</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredAssets.map((asset) => (
                    <React.Fragment key={asset.id}>
                      <tr 
                        onClick={() => setSelectedAsset(asset)}
                        className={`hover:bg-slate-800/60 transition cursor-pointer ${selectedAsset?.id === asset.id ? 'bg-slate-800/40' : ''}`}
                      >
                        <td className="px-6 py-4 font-mono text-[11px] font-bold text-slate-500">
                          {asset.asset_id}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <span className="text-sm font-semibold text-white uppercase tracking-tight">{asset.item_name}</span>
                            <span className="text-[10px] text-slate-500 font-bold uppercase">{asset.assigned_to} • {asset.brand}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded border ${
                            asset.condition_status === 'DISPOSAL' 
                            ? 'bg-rose-500/10 border-rose-500/20 text-rose-500' 
                            : asset.condition_status === 'GOOD'
                            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'
                            : 'bg-amber-500/10 border-amber-500/20 text-amber-500'
                          }`}>
                            {asset.condition_status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button 
                            onClick={(e) => { e.stopPropagation(); setIsModalOpen(true); setSelectedAsset(asset); }}
                            className="w-9 h-9 mx-auto rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/50 transition-all shadow-inner"
                          >
                            <FiCheck size={16} />
                          </button>
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* RESOLUTION TRAIL - Aligned with the Allocation Log drawer style */}
          {selectedAsset && (
            <div className="bg-[#1e293b] rounded-2xl border border-slate-800 overflow-hidden shadow-xl animate-in slide-in-from-bottom-2 duration-300">
              <div className="bg-[#111827]/50 border-b border-slate-800 px-6 py-4 flex justify-between items-center">
                <h4 className="text-[10px] font-black text-cyan-400 uppercase tracking-[0.2em] flex items-center gap-2">
                  <FiClock /> Audit Trace: {selectedAsset.asset_id}
                </h4>
                <button onClick={() => setSelectedAsset(null)} className="text-slate-500 hover:text-white transition"><FiX /></button>
              </div>
              <div className="p-8 space-y-6">
                {selectedAsset.history.map((log, index) => (
                  <div key={index} className="flex gap-6 relative">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 rounded-full bg-cyan-500 z-10"></div>
                      <div className="w-0.5 h-full bg-slate-700 absolute top-2"></div>
                    </div>
                    <div className="pb-2">
                      <div className="flex items-center gap-4 mb-1">
                        <span className="text-[11px] font-black text-white uppercase tracking-tighter">{log.action}</span>
                        <span className="text-[10px] font-mono text-slate-500 font-bold">{log.date}</span>
                      </div>
                      <p className="text-xs text-slate-400 italic">"{log.note}"</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL (RESOLUTION PORTAL) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-[#1e293b] border border-slate-700 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="bg-[#111827] px-6 py-4 border-b border-slate-800 flex justify-between items-center">
              <h5 className="text-[11px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                <FiTool className="text-cyan-400" /> Resolution Portal
              </h5>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-white transition"><FiX /></button>
            </div>
            
            <div className="p-8 space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase mb-3 tracking-widest">Target Status</label>
                <select 
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:ring-2 focus:ring-cyan-500/40 outline-none font-bold appearance-none cursor-pointer"
                >
                  <option value="GOOD">RESTORED (GOOD)</option>
                  <option value="REPAIR">UNDER MAINTENANCE</option>
                  <option value="DISPOSAL">MARKED FOR DISPOSAL</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase mb-3 tracking-widest">Action Remarks</label>
                <textarea 
                  rows="4"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-300 placeholder:text-slate-600 focus:ring-2 focus:ring-cyan-500/40 outline-none resize-none"
                  placeholder="Provide technical details of the resolution..."
                  value={actionRemarks}
                  onChange={(e) => setActionRemarks(e.target.value)}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-3 border border-slate-700 text-slate-400 rounded-xl text-[10px] font-black uppercase hover:bg-slate-800 transition"
                >Abort</button>
                <button 
                  onClick={handleUpdateStatus}
                  className="flex-1 px-4 py-3 bg-cyan-600 text-white rounded-xl text-[10px] font-black uppercase hover:bg-cyan-500 transition shadow-lg shadow-cyan-900/40"
                >Push Update</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DamageLog;