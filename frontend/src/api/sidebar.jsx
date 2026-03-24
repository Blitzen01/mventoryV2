import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  HomeIcon,
  CubeIcon,
  Squares2X2Icon,
  ExclamationTriangleIcon,
  UsersIcon,
  ClipboardDocumentListIcon,
  UserIcon,
} from "@heroicons/react/24/solid";

function Sidebar({ appName = "MVentory", appLogo = "/michaela.png", username = "User" }) {
  const location = useLocation();
  const [logsOpen, setLogsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", icon: HomeIcon, path: "/Dashboard" },
    { name: "Inventory", icon: CubeIcon, path: "/Inventory" },
    { name: "Allocation", icon: Squares2X2Icon, path: "/Allocation" },
    { name: "Damage", icon: ExclamationTriangleIcon, path: "/Damage", danger: true },
    { name: "Accounts", icon: UsersIcon, path: "/Accounts" },
  ];

  const logItems = [
    { name: "Update Logs", path: "/Update_logs" },
    { name: "Security Logs", path: "/Security_logs" },
    { name: "System Logs", path: "/System_logs" },
    { name: "Full System Logs", path: "/Full_system_logs" },
  ];

  const words = appName.split(" ");
  const displayName =
    words.length > 1 ? (
      <span>
        <span className="text-cyan-400">{words[0]}</span>
        {words.slice(1).join("")}
      </span>
    ) : (
      appName
    );

  return (
    <div className="flex flex-col justify-between min-h-screen w-64 bg-[#0f172a] border-r border-slate-800 ">
      {/* Top Section: Logo + Nav */}
      <div className="flex flex-col ">
        {/* Logo */}
        <div className="flex items-center px-4 py-4 border-b border-slate-800 ">
          <img src={appLogo} className="w-10 h-10 rounded-md" />
          <h3 className="ml-3 font-semibold text-white tracking-tight">{displayName}</h3>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-200
                  ${item.danger ? "text-red-400 hover:bg-red-500/10" : "text-slate-400 hover:text-white hover:bg-[#1e293b]"}
                  ${isActive ? (item.danger ? "bg-red-500/10 text-red-400" : "bg-[#1e293b] text-white") : ""}`}
              >
                <Icon className="w-5 h-5" />
                <span className="ml-3">{item.name}</span>
              </Link>
            );
          })}

          {/* Logs Dropdown */}
          <div>
            <button
              onClick={() => setLogsOpen(!logsOpen)}
              className="flex items-center w-full px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-[#1e293b] transition"
            >
              <ClipboardDocumentListIcon className="w-5 h-5" />
              <span className="ml-3">Logs</span>
              <svg
                className={`ml-auto h-4 w-4 transition-transform ${logsOpen ? "rotate-90" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {logsOpen && (
              <div className="mt-2 ml-6 space-y-1 border-l border-slate-700 pl-3">
                {logItems.map((log) => (
                  <Link
                    key={log.name}
                    to={log.path}
                    className="block text-sm text-slate-400 hover:text-white px-2 py-1.5 rounded-md hover:bg-[#1e293b] transition"
                  >
                    {log.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>
      </div>

      {/* Bottom Section: Profile */}
      <div className="p-3 border-t border-slate-800">
        <button
          onClick={() => setProfileOpen(!profileOpen)}
          className="flex items-center w-full px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-[#1e293b] transition"
        >
          <UserIcon className="w-5 h-5" />
          <span className="ml-2">{username}</span>
          <svg
            className={`ml-auto h-4 w-4 transition-transform ${profileOpen ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
          >
            <path strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {profileOpen && (
          <div className="mt-2 space-y-1 bg-[#111827] rounded-lg p-2 border border-slate-700">
            <Link
              to="/Profile"
              className="block text-sm text-slate-400 hover:text-white px-3 py-2 rounded-md hover:bg-[#1e293b] transition"
            >
              Profile
            </Link>
            <Link
              to="/Settings"
              className="block text-sm text-slate-400 hover:text-white px-3 py-2 rounded-md hover:bg-[#1e293b] transition"
            >
              Settings
            </Link>
            <div className="border-t border-slate-700 my-1"></div>
            <Link
              to="/Logout"
              className="block text-sm text-red-400 hover:bg-red-500/10 px-3 py-2 rounded-md transition"
            >
              Sign Out
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Sidebar;