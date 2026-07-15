import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Bell, Calendar } from 'lucide-react';

export function TopNav() {
  const [searchQuery, setSearchQuery] = useState('');
  const { notifications } = useApp();
  const unreadCount = notifications.filter((n) => !n.read).length;
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      {/* Left: Search */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search rooms, bookings..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Right: Date, Notifications, Avatar */}
      <div className="flex items-center gap-6 ml-6">
        {/* Date */}
        <div className="flex items-center gap-2 text-gray-600 text-sm">
          <Calendar size={18} />
          <span>{today}</span>
        </div>

        {/* Notifications Bell */}
        <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
          <Bell size={20} />
          {unreadCount > 0 && (
            <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>

        {/* User Avatar */}
        <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-semibold text-sm">
          RK
        </div>
      </div>
    </header>
  );
}
