const ModalBase = ({ isOpen, onClose, title, children, icon: Icon, colorClass = "text-cyan-400", maxWidth = "max-w-md" }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300" onClick={onClose} />
      <div className={`relative bg-[#1e293b] border border-slate-700 w-full ${maxWidth} rounded-xl shadow-2xl overflow-hidden animate-pop-out`}>
        <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <h6 className={`text-[11px] font-black uppercase tracking-widest flex items-center gap-2 ${colorClass}`}>
            {Icon && <Icon size={14} />} {title}
          </h6>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
};