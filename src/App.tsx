import React from 'react';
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
  return (
    <AppProvider>
      <Toaster position="top-right" richColors />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="rooms" element={<RoomList />} />
            <Route path="book" element={<BookRoom />} />
            <Route path="my-bookings" element={<MyBookings />} />
            <Route path="calendar" element={<CalendarView />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="reports" element={<Reports />} />
            <Route path="admin" element={<AdminPanel />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
