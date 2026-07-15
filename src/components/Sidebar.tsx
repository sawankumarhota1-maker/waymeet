import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Building2, 
  LayoutDashboard, 
  SquarePlus, 
  BookOpen, 
  CalendarDays, 
  Bell, 
  ChartColumn, 
  Settings, 
  LogOut 
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { currentUser, logout, unreadCount } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { path: "/", label: "Dashboard", icon: LayoutDashboard, exact: true },
    { path: "/rooms", label: "Meeting Rooms", icon: Building2 },
    { path: "/book", label: "Book Room", icon: SquarePlus },
    { path: "/my-bookings", label: "My Bookings", icon: BookOpen },
    { path: "/calendar", label: "Calendar", icon: CalendarDays },
    { path: "/notifications", label: "Notifications", icon: Bell, badge: true },
    { path: "/reports", label: "Reports", icon: ChartColumn },
    { path: "/admin", label: "Admin Panel", icon: Settings }
  ];

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-100 flex flex-col shadow-sm">
      {/* Brand logo */}
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center">
            <Building2 className="text-white" size={18} />
          </div>
          <div>
            <p className="text-gray-900 leading-none" style={{ fontSize: "15px", fontWeight: 700 }}>NALCO</p>
            <p className="text-gray-400" style={{ fontSize: "11px" }}>Room Booking</p>
          </div>
        </div>
      </div>
      
      {/* Navigation links */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="text-gray-400 px-3 mb-2" style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>
          Main Menu
        </p>
        
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.exact}
            className={({ isActive }) => 
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group relative ${
                isActive 
                  ? "bg-[#2563EB] text-white shadow-md shadow-blue-200" 
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={18} className={isActive ? "text-white" : "text-gray-400 group-hover:text-gray-600"} />
                <span style={{ fontSize: "14px", fontWeight: isActive ? 600 : 400 }}>{item.label}</span>
                {item.badge && unreadCount > 0 && (
                  <span className={`ml-auto text-xs px-1.5 py-0.5 rounded-full ${isActive ? "bg-white/20 text-white" : "bg-[#2563EB] text-white"}`} style={{ fontSize: "11px" }}>
                    {unreadCount}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      
      {/* User card profile & logout */}
      <div className="px-3 py-4 border-t border-gray-100">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-gray-50 mb-2">
          <div className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center flex-shrink-0">
            <span className="text-white" style={{ fontSize: "12px", fontWeight: 600 }}>{currentUser.avatar}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-gray-900 truncate" style={{ fontSize: "13px", fontWeight: 600 }}>{currentUser.name}</p>
            <p className="text-gray-400 truncate" style={{ fontSize: "11px" }}>
              {currentUser.role} · {currentUser.department}
            </p>
          </div>
        </div>
        
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <LogOut size={16} />
          <span style={{ fontSize: "14px" }}>Logout</span>
        </button>
      </div>
    </aside>
  );
};
