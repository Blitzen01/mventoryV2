function Footer() {
  return (
    <footer className="bg-[#111827] border-t border-slate-700/60 py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left Text */}
        <p className="text-sm text-slate-400 leading-relaxed text-center md:text-left">
          © 2026 <span className="text-white font-medium">Mventory</span> · 
          Michaela · Varay Global Corporation · Inventory Management System
        </p>

        {/* Links */}
        <div className="flex gap-8 text-sm text-slate-400 font-medium">
          <a
            href="#"
            className="transition-colors duration-200 hover:text-cyan-400"
          >
            Privacy
          </a>
          <a
            href="#"
            className="transition-colors duration-200 hover:text-cyan-400"
          >
            Terms
          </a>
          <a
            href="#"
            className="transition-colors duration-200 hover:text-cyan-400"
          >
            API
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;