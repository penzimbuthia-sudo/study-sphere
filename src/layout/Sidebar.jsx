import { NavLink } from "react-router-dom";
import { LayoutDashboard, CheckSquare, FileText, Timer, Settings } from "lucide-react";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/tasks", label: "Tasks", icon: CheckSquare },
  { to: "/notes", label: "Notes", icon: FileText },
  { to: "/timer", label: "Timer", icon: Timer },
];

export default function Sidebar({ open, onClose }) {
  return (
    <aside
      className={`w-64 min-h-screen bg-[#1a1d2e] text-white flex flex-col flex-shrink-0
        fixed inset-y-0 left-0 z-30 transition-transform duration-300
        lg:static lg:translate-x-0
        ${open ? "translate-x-0" : "-translate-x-full"}`}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 px-6 py-5 border-b border-white/10">
        <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
          <Timer size={16} className="text-white" />
        </div>
        <span className="font-bold text-lg tracking-wide">STUDYSPHERE</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-4 pb-6 space-y-1">
        <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-colors">
          <Settings size={18} />
          Settings
        </button>
        <div className="flex items-center gap-3 px-4 py-3 mt-2 bg-white/5 rounded-lg">
          <div className="w-8 h-8 rounded-full bg-indigo-400 flex items-center justify-center text-sm font-bold">P</div>
          <div>
            <p className="text-sm font-medium">Penzi</p>
            <p className="text-xs text-gray-400">penzi@example.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
