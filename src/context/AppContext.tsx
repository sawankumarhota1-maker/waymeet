import React, { createContext, useContext, useState } from 'react';
import { INITIAL_ROOMS, INITIAL_BOOKINGS, INITIAL_NOTIFICATIONS, Room, Booking, NotificationItem } from '../data/mockData';

interface AppContextType {
  isAuthenticated: boolean;
  currentUser: {
    name: string;
    id: string;
    role: 'Admin' | 'Manager' | 'Employee';
    department: string;
    avatar: string;
  };
  login: (employeeId: string, password: string) => boolean;
  logout: () => void;
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  cancelBooking: (bookingId: string) => void;
  notifications: NotificationItem[];
  markNotificationRead: (notificationId: string) => void;
  markAllRead: () => void;
  unreadCount: number;
  rooms: Room[];
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);

  const currentUser = {
    name: "Rajesh Kumar",
    id: "E001",
    role: "Admin" as const,
    department: "Engineering",
    avatar: "RK"
  };

  const login = (employeeId: string, password: string): boolean => {
    if (employeeId && password) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const addBooking = (booking: Booking) => {
    setBookings((prev) => [booking, ...prev]);
    
    // Add confirmation notification
    const newNotification: NotificationItem = {
      id: `notif-${Date.now()}`,
      type: 'confirmed',
      title: "Booking Confirmed",
      message: `Your booking "${booking.title}" for ${booking.roomName} on ${booking.date} at ${booking.startTime} has been confirmed.`,
      timestamp: new Date().toISOString(),
      read: false
    };
    
    setNotifications((prev) => [newNotification, ...prev]);
  };

  const cancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
    );
  };

  const markNotificationRead = (notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
    );
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        currentUser,
        login,
        logout,
        bookings,
        addBooking,
        cancelBooking,
        notifications,
        markNotificationRead,
        markAllRead,
        unreadCount,
        rooms
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};
