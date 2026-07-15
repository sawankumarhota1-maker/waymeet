import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';
import { Toaster } from 'sonner';
export function MainLayout({ children }) {
    const { user } = useApp();
    if (!user) {
        return _jsx(Navigate, { to: "/login" });
    }
    return (_jsxs("div", { className: "flex h-screen bg-gray-50", children: [_jsx(Toaster, { position: "top-right" }), _jsx(Sidebar, {}), _jsxs("div", { className: "flex-1 flex flex-col overflow-hidden", children: [_jsx(TopNav, {}), _jsx("main", { className: "flex-1 overflow-auto", children: children })] })] }));
}
