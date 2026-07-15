import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useApp } from '../context/AppContext';
import { CheckCircle2, Bell, AlertTriangle, RefreshCw, CheckCheck } from 'lucide-react';
export function NotificationsPage() {
    const { notifications, markNotificationAsRead } = useApp();
    const getStyleConfig = (type) => {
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
            if (!n.read)
                markNotificationAsRead(n.id);
        });
    };
    const unreadCount = notifications.filter((n) => !n.read).length;
    return (_jsxs("div", { className: "p-6 max-w-3xl mx-auto space-y-6", children: [_jsxs("div", { className: "flex justify-between items-center mb-4", children: [_jsxs("div", { children: [_jsx("h1", { className: "text-2xl font-bold text-gray-900", children: "Notifications" }), _jsx("p", { className: "text-gray-500 text-sm", children: "System updates and booking reminders." })] }), unreadCount > 0 && (_jsxs("button", { onClick: handleMarkAllRead, className: "flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl bg-white text-sm font-semibold hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm", children: [_jsx(CheckCheck, { size: 15 }), "Mark all read"] }))] }), notifications.length === 0 ? (_jsxs("div", { className: "bg-white rounded-3xl border border-gray-150 p-16 text-center shadow-sm", children: [_jsx(Bell, { className: "text-gray-200 mx-auto mb-4 opacity-60", size: 36 }), _jsx("p", { className: "text-gray-400 text-sm font-medium", children: "All caught up! No notifications yet." })] })) : (_jsx("div", { className: "space-y-3", children: notifications.map((n) => {
                    const config = getStyleConfig(n.type);
                    const Icon = config.icon;
                    return (_jsxs("div", { onClick: () => !n.read && markNotificationAsRead(n.id), className: `w-full bg-white rounded-2xl border text-left p-4 flex gap-4 transition-all shadow-sm ${n.read
                            ? 'border-gray-100 opacity-75'
                            : 'border-primary-500/20 ring-1 ring-blue-500/5 hover:border-primary-500/30'} ${!n.read ? 'cursor-pointer' : ''}`, children: [_jsx("div", { className: `w-10 h-10 rounded-xl flex items-center justify-center border flex-shrink-0 ${config.bg}`, children: _jsx(Icon, { size: 18 }) }), _jsxs("div", { className: "flex-1 min-w-0", children: [_jsxs("div", { className: "flex justify-between items-start gap-3", children: [_jsx("p", { className: "text-gray-950 font-bold text-sm leading-tight", children: n.title }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx("span", { className: "text-gray-400 text-3xs font-semibold whitespace-nowrap", style: { fontSize: '10px' }, children: new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }), !n.read && _jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-[#e11d48]" })] })] }), _jsx("p", { className: "text-gray-500 text-sm mt-1 leading-normal", children: n.message })] })] }, n.id));
                }) }))] }));
}
