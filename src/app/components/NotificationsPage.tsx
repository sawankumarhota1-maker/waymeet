import { useApp } from '../context/AppContext';
import { CheckCircle2, Bell, AlertTriangle, RefreshCw, CheckCheck, Trash2 } from 'lucide-react';

export function NotificationsPage() {
  const { notifications, markNotificationAsRead } = useApp();

  const getStyleConfig = (type: string) => {
    switch (type) {
      case 'booking':
        return { bg: 'bg-emerald-50 text-emerald-600 border-emerald-100/50', icon: CheckCircle2 };
      case 'alert':
        return { bg: 'bg-red-50 text-red-500 border-red-100/50', icon: AlertTriangle };
      case 'reminder':
        return { bg: 'bg-purple-50 text-purple-600 border-purple-100/50', icon: Bell };
      case 'info':
      default:
        return { bg: 'bg-primary-50 text-primary-600 border-blue-100/50', icon: RefreshCw };
    }
  };

  const handleMarkAllRead = () => {
    notifications.forEach((n) => {
      if (!n.read) markNotificationAsRead(n.id);
    });
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-500 text-sm">System updates and booking reminders.</p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllRead}
            className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl bg-white text-sm font-semibold hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
          >
            <CheckCheck size={15} />
            Mark all read
          </button>
        )}
      </div>

      {/* Notifications List */}
      {notifications.length === 0 ? (
        <div className="bg-white rounded-3xl border border-gray-150 p-16 text-center shadow-sm">
          <Bell className="text-gray-200 mx-auto mb-4 opacity-60" size={36} />
          <p className="text-gray-400 text-sm font-medium">All caught up! No notifications yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => {
            const config = getStyleConfig(n.type);
            const Icon = config.icon;

            return (
              <div
                key={n.id}
                onClick={() => !n.read && markNotificationAsRead(n.id)}
                className={`w-full bg-white rounded-2xl border text-left p-4 flex gap-4 transition-all shadow-sm ${
                  n.read
                    ? 'border-gray-100 opacity-75'
                    : 'border-primary-500/20 ring-1 ring-blue-500/5 hover:border-primary-500/30'
                } ${!n.read ? 'cursor-pointer' : ''}`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border flex-shrink-0 ${config.bg}`}>
                  <Icon size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-3">
                    <p className="text-gray-950 font-bold text-sm leading-tight">{n.title}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400 text-3xs font-semibold whitespace-nowrap" style={{ fontSize: '10px' }}>
                        {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      {!n.read && <span className="w-2.5 h-2.5 rounded-full bg-[#e11d48]" />}
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm mt-1 leading-normal">{n.message}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
