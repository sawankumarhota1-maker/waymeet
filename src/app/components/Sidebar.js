import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Building2, LayoutDashboard, DoorClosed, CalendarDays, Bookmark, Bell, BarChart3, Settings, LogOut, MessageSquare } from 'lucide-react';
const MENU_ITEMS = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/rooms', label: 'Meeting Rooms', icon: DoorClosed },
    { href: '/company-schedule', label: 'Company Schedule', icon: CalendarDays },
    { href: '/tweets', label: 'NALCO Tweets', icon: MessageSquare },
    { href: '/my-bookings', label: 'My Bookings', icon: Bookmark },
    { href: '/notifications', label: 'Notifications', icon: Bell },
    { href: '/reports', label: 'Reports', icon: BarChart3 },
    { href: '/admin', label: 'Admin Panel', icon: Settings },
];
export function Sidebar() {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, setUser } = useApp();
    const handleLogout = () => {
        setUser(null);
        navigate('/login');
    };
    return (_jsxs("aside", { className: "w-64 bg-white border-r border-gray-200 flex flex-col", children: [_jsx("div", { className: "p-6 border-b border-gray-200", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "bg-primary-600 p-2 rounded-lg", children: _jsx(Building2, { size: 24, className: "text-white" }) }), _jsxs("div", { children: [_jsx("h1", { className: "text-gray-900 font-bold", children: "NALCO" }), _jsx("p", { className: "text-gray-500 text-xs", children: "Meeting Room System" })] })] }) }), _jsxs("nav", { className: "flex-1 px-4 py-6 space-y-2 overflow-y-auto", children: [_jsx("p", { className: "text-gray-400 px-4 mt-4 mb-6 text-[10px] font-bold uppercase tracking-wider", children: "Main Menu" }), MENU_ITEMS.map((item) => {
                        const isActive = location.pathname === item.href;
                        const Icon = item.icon;
                        return (_jsxs(Link, { to: item.href, className: `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                ? 'bg-primary-50 text-primary-600'
                                : 'text-gray-600 hover:bg-gray-50'}`, children: [_jsx(Icon, { size: 20 }), _jsx("span", { className: "text-sm font-medium", children: item.label })] }, item.href));
                    })] }), _jsxs("div", { className: "p-4 border-t border-gray-200 space-y-4", children: [user && (_jsxs("div", { className: "px-4 py-3 bg-gray-50 rounded-lg", children: [_jsx("p", { className: "text-gray-900 font-medium text-sm", children: user.name }), _jsx("p", { className: "text-gray-500 text-xs", children: user.role })] })), _jsxs("button", { onClick: handleLogout, className: "w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium", children: [_jsx(LogOut, { size: 18 }), "Logout"] })] })] }));
}
