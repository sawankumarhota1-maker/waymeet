import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Toaster } from 'sonner';
import { LoginScreen } from './components/LoginScreen';
import { MainLayout } from './components/MainLayout';
import { Dashboard } from './components/Dashboard';
import { RoomList } from './components/RoomList';
import { BookRoom } from './components/BookRoom';
import { MyBookings } from './components/MyBookings';
import { CalendarView } from './components/CalendarView';
import { NotificationsPage } from './components/NotificationsPage';
import { Reports } from './components/Reports';
import { AdminPanel } from './components/AdminPanel';
function App() {
    return (_jsxs(AppProvider, { children: [_jsx(Toaster, { position: "top-right", richColors: true }), _jsx(BrowserRouter, { children: _jsxs(Routes, { children: [_jsx(Route, { path: "/login", element: _jsx(LoginScreen, {}) }), _jsxs(Route, { path: "/", element: _jsx(MainLayout, {}), children: [_jsx(Route, { index: true, element: _jsx(Dashboard, {}) }), _jsx(Route, { path: "rooms", element: _jsx(RoomList, {}) }), _jsx(Route, { path: "book", element: _jsx(BookRoom, {}) }), _jsx(Route, { path: "my-bookings", element: _jsx(MyBookings, {}) }), _jsx(Route, { path: "calendar", element: _jsx(CalendarView, {}) }), _jsx(Route, { path: "notifications", element: _jsx(NotificationsPage, {}) }), _jsx(Route, { path: "reports", element: _jsx(Reports, {}) }), _jsx(Route, { path: "admin", element: _jsx(AdminPanel, {}) })] })] }) })] }));
}
export default App;
