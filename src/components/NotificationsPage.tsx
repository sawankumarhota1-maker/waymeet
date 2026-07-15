import React from 'react';
import { useApp } from '../context/AppContext';
import { Bell, CheckCheck, CheckCircle2, AlertCircle, XCircle, RefreshCw } from 'lucide-react';

const iconsMapping = {
  confirmed: {
    icon: <CheckCircle2 size={18} className="text-emerald-600" />,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100"
  },
  cancelled: {
    icon: <XCircle size={18} className="text-red-500" />,
    color: "text-red-500",
    bg: "bg-red-50",
    border: "border-red-100"
  },
  changed: {
    icon: <RefreshCw size={18} className="text-blue-600" />,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100"
  },
  reminder: {
    icon: <Bell size={18} className="text-purple-600" />,
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-100"
  }
};

function formatRelativeTime(timestamp: string) {
  const current = new Date("2026-07-10T09:00:00");
  const dateVal = new Date(timestamp);
  const diffMs = current.getTime() - dateVal.getTime();
  const diffMins = Math.max(0, Math.floor(diffMs / 60000));
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
}

export const NotificationsPage: React.FC = () => {
  const { notifications, markNotificationRead, markAllRead, unreadCount } = useApp();

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-1" style={{ fontSize: "22px", fontWeight: 700 }}>Notifications</h1>
          <p className="text-gray-500 text-sm">
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}` : "All caught up!"}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm transition-colors font-medium bg-white"
          >
            <CheckCheck size={15} />
            Mark all as read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center shadow-sm">
          <Bell size={32} className="text-gray-200 mx-auto mb-3" />
          <p className="text-gray-400 text-sm">No notifications yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => {
            const config = iconsMapping[n.type] ?? iconsMapping.reminder;
            return (
              <button
                key={n.id}
                onClick={() => markNotificationRead(n.id)}
                className={`w-full text-left bg-white rounded-2xl border shadow-sm p-4 transition-all hover:shadow-md flex gap-4 ${
                  n.read ? "border-gray-100 opacity-75" : "border-blue-500/20"
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border ${config.bg} ${config.border} ${config.color}`}>
                  {config.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className={`font-semibold text-sm ${n.read ? "text-gray-600" : "text-gray-900"}`}>
                      {n.title}
                    </p>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-gray-400 text-xs">{formatRelativeTime(n.timestamp)}</span>
                      {!n.read && (
                        <span className="w-2 h-2 rounded-full bg-[#2563EB] flex-shrink-0"></span>
                      )}
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm mt-0.5 leading-relaxed">{n.message}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`px-2 py-0.5 rounded-md text-xs font-semibold uppercase tracking-wide border border-current ${config.bg} ${config.color}`} style={{ fontSize: "10px" }}>
                      {n.type}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
