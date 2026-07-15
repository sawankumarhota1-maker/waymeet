import { jsx as _jsx } from "react/jsx-runtime";
import { MainLayout } from './components/MainLayout';
import { LoginScreen } from './components/LoginScreen';
import { Dashboard } from './components/Dashboard';
import { RoomList } from './components/RoomList';
import { BookRoom } from './components/BookRoom';
import { MyBookings } from './components/MyBookings';
import { AdminPanel } from './components/AdminPanel';
import { CalendarView } from './components/CalendarView';
import { NotificationsPage } from './components/NotificationsPage';
import { Reports } from './components/Reports';
import { CompanySchedule } from './components/CompanySchedule';
export const routes = [
    {
        path: '/login',
        element: _jsx(LoginScreen, {}),
    },
    {
        path: '/',
        element: _jsx(MainLayout, { children: _jsx(Dashboard, {}) }),
    },
    {
        path: '/dashboard',
        element: _jsx(MainLayout, { children: _jsx(Dashboard, {}) }),
    },
    {
        path: '/rooms',
        element: _jsx(MainLayout, { children: _jsx(RoomList, {}) }),
    },
    {
        path: '/book-room',
        element: _jsx(MainLayout, { children: _jsx(BookRoom, {}) }),
    },
    {
        path: '/company-schedule',
        element: _jsx(MainLayout, { children: _jsx(CompanySchedule, {}) }),
    },
    {
        path: '/my-bookings',
        element: _jsx(MainLayout, { children: _jsx(MyBookings, {}) }),
    },
    {
        path: '/calendar',
        element: _jsx(MainLayout, { children: _jsx(CalendarView, {}) }),
    },
    {
        path: '/notifications',
        element: _jsx(MainLayout, { children: _jsx(NotificationsPage, {}) }),
    },
    {
        path: '/reports',
        element: _jsx(MainLayout, { children: _jsx(Reports, {}) }),
    },
    {
        path: '/admin',
        element: _jsx(MainLayout, { children: _jsx(AdminPanel, {}) }),
    },
];
