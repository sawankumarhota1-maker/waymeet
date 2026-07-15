import { RouteObject } from 'react-router-dom';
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

export const routes: RouteObject[] = [
  {
    path: '/login',
    element: <LoginScreen />,
  },
  {
    path: '/',
    element: <MainLayout><Dashboard /></MainLayout>,
  },
  {
    path: '/dashboard',
    element: <MainLayout><Dashboard /></MainLayout>,
  },
  {
    path: '/rooms',
    element: <MainLayout><RoomList /></MainLayout>,
  },
  {
    path: '/book-room',
    element: <MainLayout><BookRoom /></MainLayout>,
  },
  {
    path: '/company-schedule',
    element: <MainLayout><CompanySchedule /></MainLayout>,
  },
  {
    path: '/my-bookings',
    element: <MainLayout><MyBookings /></MainLayout>,
  },
  {
    path: '/calendar',
    element: <MainLayout><CalendarView /></MainLayout>,
  },
  {
    path: '/notifications',
    element: <MainLayout><NotificationsPage /></MainLayout>,
  },
  {
    path: '/reports',
    element: <MainLayout><Reports /></MainLayout>,
  },
  {
    path: '/admin',
    element: <MainLayout><AdminPanel /></MainLayout>,
  },
];
