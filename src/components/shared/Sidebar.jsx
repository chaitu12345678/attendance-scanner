import { NavLink } from 'react-router-dom';
import { X, GraduationCap } from 'lucide-react';

export default function Sidebar({ items, role, mobileOpen, onClose }) {
  const roleLabels = {
    organizer: 'Organizer',
    faculty: 'Faculty Head',
    admin: 'Principal / Admin',
  };

  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`fixed top-0 left-0 h-full w-64 gradient-bg text-white z-50 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-white/20 rounded-lg flex items-center justify-center">
              <GraduationCap size={20} />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight">CampusVerse</h1>
              <p className="text-[10px] text-white/70 uppercase tracking-wider">{roleLabels[role]}</p>
            </div>
          </div>
          <button className="lg:hidden text-white/70 hover:text-white" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-3">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all mb-0.5 ${
                  isActive
                    ? 'bg-white/20 text-white shadow-sm'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">
              {role === 'organizer' ? 'AM' : role === 'faculty' ? 'RK' : 'SP'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">
                {role === 'organizer' ? 'Arjun Mehta' : role === 'faculty' ? 'Dr. Rajesh Kumar' : 'Dr. S. Patil'}
              </p>
              <p className="text-[11px] text-white/60 truncate">
                {role === 'organizer' ? 'Tech Innovators Forum' : role === 'faculty' ? 'CS Department' : 'Principal'}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
