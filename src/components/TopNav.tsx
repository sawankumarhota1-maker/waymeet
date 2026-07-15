import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Search, Bell, ChevronDown } from 'lucide-react';

export const TopNav: React.FC = () => {
  const { currentUser, unreadCount } = useApp();
  const navigate = useNavigate();
  const [searchVal, setSearchVal] = useState("");
  
  const formattedDate = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  return (
    <header className="h-16 bg-white border-b border-gray-100 px-6 flex items-center gap-4 sticky top-0 z-30 shadow-sm">
      {/* Search Bar */}
      <div className="flex-1 max-w-md relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        <input
          type="text"
          placeholder="Search rooms, bookings..."
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          className="w-full h-9 pl-9 pr-4 rounded-xl bg-gray-50 border border-gray-100 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/20 transition-all"
        />
      </div>
      
      {/* Right side items */}
      <div className="flex items-center gap-3 ml-auto">
        {/* Date */}
        <div className="hidden md:flex items-center text-gray-500 text-sm">
          {formattedDate}
        </div>
        
        {/* Notification bell */}
        <button
          onClick={() => navigate("/notifications")}
          className="relative w-9 h-9 rounded-xl bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-colors"
        >
          <Bell size={18} className="text-gray-600" />
          {unreadCount > 0 && (
            <span 
              className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white" 
              style={{ fontSize: "10px", fontWeight: 700 }}
            >
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </button>
        
        {/* User profile dropdown indicator */}
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-gray-50 transition-colors">
          <div className="w-7 h-7 rounded-full bg-[#2563EB] flex items-center justify-center">
            <span className="text-white" style={{ fontSize: "11px", fontWeight: 600 }}>{currentUser.avatar}</span>
          </div>
          <span className="text-gray-700 text-sm font-medium hidden sm:block">
            {currentUser.name.split(" ")[0]}
          </span>
          <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
        </button>
      </div>
    </header>
  );
};
