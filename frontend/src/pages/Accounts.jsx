import React, { useState, useEffect } from "react";
import Sidebar from "../api/sidebar.jsx";
import { FiUsers, FiUserPlus, FiShield, FiUserCheck, FiUserX, FiTrash2, FiRefreshCcw, FiKey, FiSearch, FiMoreVertical } from "react-icons/fi";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [view, setView] = useState("active"); // 'active' or 'archived'
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    // Fetch users from your PHP API
    fetch(`http://localhost/api/users.php?status=${view}`)
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error("Error:", err));
  }, [view]);

  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-sans flex overflow-hidden">
      <aside className="w-64 bg-[#111827] border-r border-slate-800 hidden md:flex flex-col">
        <Sidebar />
      </aside>

      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* TOPBAR */}
        <header className="bg-[#111827] border-b border-slate-800 px-6 py-4 flex justify-between items-center shrink-0 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <FiShield className="text-cyan-400 text-xl animate-pulse" />
            <h2 className="text-lg font-semibold text-white tracking-tight">Access Control</h2>
          </div>
          <div className="flex gap-4">
             <button 
                onClick={() => setView("active")}
                className={`px-4 py-1.5 rounded-lg text-[10px] font-black tracking-widest transition-all ${view === 'active' ? 'bg-cyan-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
             >
                ACTIVE ACCOUNTS
             </button>
             <button 
                onClick={() => setView("archived")}
                className={`px-4 py-1.5 rounded-lg text-[10px] font-black tracking-widest transition-all ${view === 'archived' ? 'bg-rose-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
             >
                ARCHIVE LOG
             </button>
          </div>
        </header>

        {/* CONTENT */}
        <main className="p-8 flex-1 overflow-y-auto space-y-6">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-[10px] uppercase text-slate-500 font-black tracking-[0.2em]">Personnel Management</p>
              <h1 className="text-2xl font-black text-white mt-1">
                {view === 'active' ? 'System Users' : 'Archived Records'}
              </h1>
            </div>
            <button className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-2.5 rounded-xl text-[10px] font-black transition-all shadow-lg shadow-cyan-600/10 uppercase tracking-widest">
              <FiUserPlus /> New User
            </button>
          </div>

          {/* USER TABLE */}
          <div className="bg-[#1e293b] rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
            <div className="p-4 border-b border-slate-800 bg-[#111827]/50 flex justify-between">
                <div className="relative w-72">
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
                    <input 
                        type="text" 
                        placeholder="SEARCH BY EMAIL OR ROLE..."
                        className="bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-2 pl-10 text-[10px] font-bold text-slate-200 w-full focus:ring-1 focus:ring-cyan-500 outline-none"
                    />
                </div>
            </div>

            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#111827]/30 text-slate-500 text-[10px] uppercase tracking-widest font-black border-b border-slate-800">
                  <th className="px-8 py-4">User Identity</th>
                  <th className="px-6 py-4">Security Role</th>
                  <th className="px-6 py-4 text-center">Status</th>
                  <th className="px-8 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {users.length > 0 ? users.map((user) => (
                  <tr key={user.user_id} className="hover:bg-slate-800/40 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-white tracking-tight">{user.email}</span>
                        <span className="text-[9px] text-slate-500 font-mono mt-0.5 uppercase">ID: {user.user_id}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`text-[10px] font-black px-2.5 py-1 rounded border ${
                        user.role === 'Admin' ? 'border-cyan-500/30 text-cyan-400 bg-cyan-500/5' : 'border-slate-700 text-slate-400 bg-slate-800'
                      } uppercase tracking-tighter`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${user.deleted_at ? 'bg-rose-500 shadow-[0_0_8px_#f43f5e]' : 'bg-emerald-500 shadow-[0_0_8px_#10b981]'}`}></div>
                        <span className="text-[10px] font-black uppercase text-slate-400">{user.deleted_at ? 'Archived' : 'Active'}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {view === 'active' ? (
                            <>
                                <button title="Change Password" data-tippy-content="Reset Password" className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-lg border border-slate-700"><FiKey size={14}/></button>
                                <button title="Archive" className="p-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 rounded-lg border border-rose-500/30"><FiUserX size={14}/></button>
                            </>
                        ) : (
                            <>
                                <button title="Restore" className="p-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 rounded-lg border border-emerald-500/30"><FiRefreshCcw size={14}/></button>
                                <button title="Wipe" className="p-2 bg-rose-600 text-white rounded-lg border border-rose-700 shadow-lg"><FiTrash2 size={14}/></button>
                            </>
                        )}
                      </div>
                    </td>
                  </tr>
                )) : (
                    <tr>
                        <td colSpan="4" className="px-8 py-12 text-center text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">No personnel records detected</td>
                    </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}

export default UserManagement;