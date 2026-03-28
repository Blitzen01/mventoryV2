// src/components/overlays/UserModals.jsx
import React, { useState } from "react";
import { 
  FiUser, FiEdit, FiUserPlus, FiTrash2, FiMail, FiCalendar, 
  FiShield, FiMapPin, FiPhone, FiActivity, FiInfo, FiCheckCircle 
} from "react-icons/fi";

// ----------------------------------------------------------------------
// Reusable Premium Components
// ----------------------------------------------------------------------

const ModalBase = ({ isOpen, onClose, title, children, icon: Icon, colorClass = "text-cyan-400", maxWidth = "max-w-2xl" }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" onClick={onClose} />
      <div className={`relative bg-[#0f172a] border border-white/10 w-full ${maxWidth} rounded-2xl shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden animate-in fade-in zoom-in duration-200`}>
        {/* Header Decor */}
        <div className={`h-1 w-full bg-gradient-to-r from-transparent via-current to-transparent opacity-50 ${colorClass}`} />
        
        <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl bg-white/5 shadow-inner ${colorClass}`}>
              {Icon && <Icon size={20} />}
            </div>
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-[0.2em]">{title}</h3>
              <p className="text-[10px] text-slate-500 font-medium">System Management v2.0</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-all">✕</button>
        </div>
        <div className="max-h-[85vh] overflow-y-auto custom-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
};

const DataCard = ({ title, children, icon: Icon }) => (
  <div className="bg-white/[0.03] border border-white/5 rounded-xl p-5 space-y-4">
    <div className="flex items-center gap-2 pb-2 border-b border-white/5">
      {Icon && <Icon className="text-cyan-500/70" size={14} />}
      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{title}</span>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {children}
    </div>
  </div>
);

const DetailItem = ({ label, value, icon: Icon, fullWidth = false }) => (
  <div className={`flex flex-col gap-1.5 ${fullWidth ? 'col-span-full' : ''}`}>
    <label className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1.5">
      {Icon && <Icon size={12} className="opacity-50" />} {label.replace(/_/g, ' ')}
    </label>
    <div className="text-sm text-slate-200 font-medium bg-white/[0.02] border border-white/[0.05] px-3 py-2 rounded-lg">
      {value || <span className="text-slate-600 italic font-normal">Not provided</span>}
    </div>
  </div>
);


// ==============================
// VIEW USER MODAL (Upgraded)
// ==============================

const profile_path = import.meta.env.VITE_PROFILE_PATH || "/image/profiles/";
const default_image = `${profile_path}default.png`;

export const ViewUserModal = ({ isOpen, onClose, user }) => {
  if (!isOpen || !user) return null;
  
  // 1. Extract details safely
  const details = user.detail || user.user_details || {};
  const isArchived = details.deleted_at;

  // 2. Determine the image filename
  const imageName = user.profile_image || details.profile_image || details.profile;
  
  // 3. Set the Source: Use imageName if it exists, otherwise use 'default.png'
  const initialSrc = imageName 
    ? `${profile_path}${imageName}` 
    : `${profile_path}default.png`;

  return (
    <ModalBase isOpen={isOpen} onClose={onClose} title="User Intelligence" icon={FiUser} maxWidth="max-w-4xl">
      <div className="p-8">
        {/* --- Header Identity Section --- */}
        <div className="flex flex-col md:flex-row items-center gap-8 pb-8 border-b border-white/5 mb-8">
          <div className="relative group">
            <div className="absolute inset-0 bg-cyan-500 rounded-2xl blur opacity-10 group-hover:opacity-20 transition-opacity" />
            
            <div className="relative w-32 h-32 rounded-2xl overflow-hidden bg-slate-900 border-2 border-white/10 shadow-2xl flex items-center justify-center">
              
              <img 
                key={user.id} // Forces the image to "reset" when switching users
                src={initialSrc} 
                className="w-full h-full object-cover animate-in fade-in duration-500" 
                alt="Profile" 
                onLoad={(e) => {
                  e.target.style.display = 'block'; // Ensure it's visible if it loads
                }}
                onError={(e) => {
                  // If the specific user image failed, try default.png
                  const defaultUrl = `${window.location.origin}${profile_path}default.png`;
                  
                  if (e.target.src !== defaultUrl) {
                    e.target.src = defaultUrl;
                  } else {
                    // If default.png ALSO fails, hide image and show letter
                    e.target.style.display = 'none';
                    const fallback = e.target.nextSibling;
                    if (fallback) {
                        fallback.classList.remove('hidden');
                        fallback.classList.add('flex');
                    }
                  }
                }}
              />

              {/* Letter Fallback (Hidden by default, only shows if everything fails) */}
              <div className="hidden items-center justify-center h-full w-full text-slate-500 text-4xl font-black bg-slate-900">
                {user.full_name?.charAt(0) || user.first_name?.charAt(0) || "U"}
              </div>
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
              <h2 className="text-2xl font-black text-white tracking-tight">
                {user.full_name || `${details.first_name} ${details.last_name}`}
              </h2>
              <span className={`px-3 py-1 text-[10px] font-black uppercase rounded-full border ${
                isArchived ? "bg-rose-500/10 border-rose-500/20 text-rose-400" : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
              }`}>
                {isArchived ? "Archived" : "Active Member"}
              </span>
            </div>
            <p className="text-slate-400 font-medium text-sm">Registry ID: <span className="text-cyan-500/80 font-mono">#USR-{user.id?.toString().padStart(4, '0')}</span></p>
          </div>
        </div>

        {/* --- Data Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <DataCard title="Account Credentials" icon={FiShield}>
            <DetailItem label="Username" value={details.username || user.username} icon={FiUser} />
            <DetailItem label="Primary Email" value={user.email} icon={FiMail} />
            <DetailItem label="Account Type" value={details.role} />
            <DetailItem label="Registration Date" value={new Date(user.created_at).toLocaleDateString()} icon={FiCalendar} />
          </DataCard>

          <DataCard title="Extended Profile" icon={FiInfo}>
            <DetailItem label="First Name" value={user.first_name || details.first_name} />
            <DetailItem label="Last Name" value={user.last_name || details.last_name} />
            <DetailItem label="Contact Number" value={details.phone || details.phone_number} icon={FiPhone} />
            <DetailItem label="Current Address" value={details.address} icon={FiMapPin} fullWidth />
          </DataCard>

          <DataCard title="Activity Logs" icon={FiActivity}>
            <DetailItem label="Last Online" value={user.last_login_at || "Never"} />
            <DetailItem label="Account Modified" value={user.updated_at} />
            {details.deleted_at && (
              <DetailItem label="Archive Date" value={details.deleted_at} color="text-rose-400" />
            )}
          </DataCard>

          <DataCard title="Notes & Status" icon={FiEdit}>
             <DetailItem label="Bio / Notes" value={details.bio || "No description provided."} fullWidth />
          </DataCard>
        </div>
        
        <div className="flex justify-end pt-8 mt-8 border-t border-white/5">
          <button onClick={onClose} className="px-10 py-3 bg-white/5 hover:bg-white/10 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all border border-white/5">
            Dismiss Registry
          </button>
        </div>
      </div>
    </ModalBase>
  );
};

// ==============================
// EDIT USER MODAL (Functional)
// ==============================
export const EditUserModal = ({ isOpen, onClose, user, onSave }) => {
  if (!isOpen || !user) return null;
  const details = user.detail || user.user_details || {};

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    // We pass back the flat data, and your backend should handle 
    // mapping the keys to the correct tables.
    onSave({ id: user.id, ...data });
  };

  const inputClass = "w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all placeholder:text-slate-700";
  const labelClass = "text-[10px] font-bold text-slate-500 uppercase ml-1 mb-1 block tracking-wider";

  return (
    <ModalBase isOpen={isOpen} onClose={onClose} title="Update Profile Intelligence" icon={FiEdit} maxWidth="max-w-3xl">
      <form onSubmit={handleSubmit} className="p-8 flex flex-col">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
          
          <div className="col-span-full border-b border-white/5 pb-2 mb-2">
             <h4 className="text-xs font-black text-cyan-500 uppercase tracking-[0.2em]">Authentication Layer</h4>
          </div>

          <div className="space-y-1">
            <label className={labelClass}>Username</label>
            <input name="username" defaultValue={details.username} className={inputClass} />
          </div>
          <div className="space-y-1">
            <label className={labelClass}>Email Address</label>
            <input name="email" type="email" defaultValue={user.email} className={inputClass} />
          </div>

          <div className="col-span-full border-b border-white/5 pb-2 mt-4 mb-2">
             <h4 className="text-xs font-black text-cyan-500 uppercase tracking-[0.2em]">Detail Layer (user_details)</h4>
          </div>

          <div className="space-y-1">
            <label className={labelClass}>First Name</label>
            <input name="first_name" defaultValue={user.first_name || details.first_name} className={inputClass} />
          </div>
          <div className="space-y-1">
            <label className={labelClass}>Last Name</label>
            <input name="last_name" defaultValue={user.last_name || details.last_name} className={inputClass} />
          </div>
          <div className="space-y-1">
            <label className={labelClass}>Phone Number</label>
            <input name="phone_number" defaultValue={details.phone} className={inputClass} />
          </div>
          <div className="space-y-1">
            <label className={labelClass}>System Role</label>
            <select name="role" defaultValue={details.role} className={inputClass}>
               <option value="admin">Administrator</option>
               <option value="user">Standard User</option>
               <option value="moderator">Moderator</option>
            </select>
          </div>
          <div className="space-y-1 col-span-full">
            <label className={labelClass}>Physical Address</label>
            <textarea name="address" defaultValue={details.address} rows="2" className={inputClass + " resize-none"} />
          </div>
        </div>

        <div className="pt-10 flex gap-4">
          <button type="submit" className="flex-[2] py-4 bg-cyan-600 hover:bg-cyan-500 text-white text-[11px] font-black uppercase tracking-[0.3em] rounded-xl shadow-xl shadow-cyan-900/20 transition-all active:scale-[0.98]">
            Commit Changes
          </button>
          <button type="button" onClick={onClose} className="flex-1 py-4 text-slate-500 hover:text-white text-[11px] font-black uppercase tracking-widest transition-all">
            Abort
          </button>
        </div>
      </form>
    </ModalBase>
  );
};

// ==============================
// ARCHIVE USER MODAL
// ==============================
export const ArchiveUserModal = ({ isOpen, onClose, user, onArchive }) => {
  if (!isOpen || !user) return null;

  return (
    <ModalBase isOpen={isOpen} onClose={onClose} title="System Override" icon={FiTrash2} colorClass="text-rose-500" maxWidth="max-w-md">
      <div className="p-8 text-center space-y-6">
        <div className="relative inline-block">
            <div className="absolute inset-0 bg-rose-500 blur-2xl opacity-20" />
            <div className="relative w-20 h-20 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center justify-center mx-auto text-rose-500">
                <FiTrash2 size={32} />
            </div>
        </div>
        
        <div className="space-y-2">
            <h3 className="text-xl font-bold text-white tracking-tight">Archive Record?</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
                You are about to move <span className="text-white font-bold">{user.full_name}</span> to the archive. This will revoke all active session tokens immediately.
            </p>
        </div>

        <div className="flex flex-col gap-3 pt-4">
          <button 
            onClick={() => onArchive(user.id)}
            className="w-full py-4 bg-rose-600 hover:bg-rose-500 text-white text-xs font-black uppercase tracking-[0.2em] rounded-xl shadow-xl shadow-rose-900/20 transition-all"
          >
            Confirm Deactivation
          </button>
          <button onClick={onClose} className="w-full py-3 text-slate-500 hover:text-slate-300 text-xs font-bold uppercase tracking-widest transition-all">
            Aborted
          </button>
        </div>
      </div>
    </ModalBase>
  );
};

// ==============================
// ADD USER MODAL
// ==============================
export const AddUserModal = ({ isOpen, onClose, onCreate }) => {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    onCreate({
      first_name: formData.get("first_name"),
      last_name: formData.get("last_name"),
      email: formData.get("email"),
      role: formData.get("role"),
    });
  };

  const inputClass = "w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all placeholder:text-slate-600";

  return (
    <ModalBase isOpen={isOpen} onClose={onClose} title="Register New Identity" icon={FiUserPlus} maxWidth="max-w-md">
      <form onSubmit={handleSubmit} className="p-8 space-y-5">
        <div className="text-center mb-2">
          <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto text-cyan-400 mb-4">
            <FiUserPlus size={28} />
          </div>
          <p className="text-slate-400 text-xs">Initialize a new user profile within the system core.</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">First Name</label>
            <input name="first_name" placeholder="John" required className={inputClass} />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Last Name</label>
            <input name="last_name" placeholder="Doe" required className={inputClass} />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Email Address</label>
          <input name="email" type="email" placeholder="user@system.com" required className={inputClass} />
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-slate-500 uppercase ml-1">Assign Role</label>
          <select name="role" className={inputClass + " appearance-none cursor-pointer"}>
            <option value="user" className="bg-[#0f172a]">Standard User</option>
            <option value="admin" className="bg-[#0f172a]">Administrator</option>
            <option value="editor" className="bg-[#0f172a]">Editor</option>
          </select>
        </div>

        <div className="pt-6 flex flex-col gap-3">
          <button 
            type="submit" 
            className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-xl shadow-lg shadow-cyan-900/20 transition-all active:scale-[0.98]"
          >
            CREATE PROVISION
          </button>
          <button 
            type="button" 
            onClick={onClose} 
            className="w-full py-2 text-slate-500 hover:text-slate-300 text-[10px] font-bold uppercase tracking-widest transition-all"
          >
            Cancel
          </button>
        </div>
      </form>
    </ModalBase>
  );
};