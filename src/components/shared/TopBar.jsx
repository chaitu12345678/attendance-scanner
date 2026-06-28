import { useState } from 'react';
import { Menu, Bell, Search, ChevronDown, LogOut, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { notifications } from '../../data/mockData';

export default function TopBar({ onMenuClick, breadcrumbs }) {
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const unreadCount = notifications.filter(n => !n.read).length;

  const pathSegments = location.pathname.split('/').filter(Boolean);
  const currentBreadcrumbs = breadcrumbs || pathSegments.map((seg, i) => ({
    label: seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, ' '),
    path: '/' + pathSegments.slice(0, i + 1).join('/'),
  }));

  return (
    <header className="bg-white border-b border-gray-100 px-4 lg:px-6 py-3 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button className="lg:hidden text-gray-500 hover:text-gray-700" onClick={onMenuClick}>
          <Menu size={22} />
        </button>
        <nav className="hidden sm:flex items-center gap-1.5 text-sm text-gray-500">
          {currentBreadcrumbs.map((crumb, i) => (
            <span key={crumb.path} className="flex items-center gap-1.5">
              {i > 0 && <span className="text-gray-300">/</span>}
              <span className={i === currentBreadcrumbs.length - 1 ? 'text-gray-900 font-medium' : 'hover:text-primary-600 cursor-pointer'}>
                {crumb.label}
              </span>
            </span>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden md:flex items-center bg-gray-50 rounded-lg px-3 py-1.5 gap-2 border border-gray-100">
          <Search size={16} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search events, documents..."
            className="bg-transparent outline-none text-sm w-48 lg:w-64 text-gray-700 placeholder-gray-400"
          />
        </div>

        <div className="relative">
          <button
            className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
            onClick={() => { setShowNotif(!showNotif); setShowProfile(false); }}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotif && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
                <h3 className="font-semibold text-sm">Notifications</h3>
                <span className="text-xs text-primary-600 cursor-pointer hover:underline">Mark all read</span>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map(n => (
                  <div key={n.id} className={`px-4 py-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer ${!n.read ? 'bg-primary-50/30' : ''}`}>
                    <div className="flex items-start gap-2">
                      <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                        n.type === 'success' ? 'bg-green-500' : n.type === 'warning' ? 'bg-yellow-500' : n.type === 'danger' ? 'bg-red-500' : 'bg-blue-500'
                      }`} />
                      <div>
                        <p className="text-sm text-gray-700">{n.message}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            className="flex items-center gap-2 p-1.5 hover:bg-gray-50 rounded-lg transition-colors"
            onClick={() => { setShowProfile(!showProfile); setShowNotif(false); }}
          >
            <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center text-white text-xs font-bold">
              AM
            </div>
            <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50">
              <button className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                <User size={16} /> Profile
              </button>
              <button
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 border-t border-gray-50"
                onClick={() => navigate('/')}
              >
                <LogOut size={16} /> Switch Role
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
