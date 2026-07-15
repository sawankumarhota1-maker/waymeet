import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useState } from 'react';
import { INITIAL_ROOMS, INITIAL_BOOKINGS, INITIAL_NOTIFICATIONS } from '../data/mockData';
const AppContext = createContext(null);
export const AppProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
    const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
    const [rooms, setRooms] = useState(INITIAL_ROOMS);
    const currentUser = {
        name: "Rajesh Kumar",
        id: "E001",
        role: "Admin",
        department: "Engineering",
        avatar: "RK"
    };
    const login = (employeeId, password) => {
        if (employeeId && password) {
            setIsAuthenticated(true);
            return true;
        }
        return false;
    };
    const logout = () => {
        setIsAuthenticated(false);
    };
    const addBooking = (booking) => {
        setBookings((prev) => [booking, ...prev]);
        // Add confirmation notification
        const newNotification = {
            id: `notif-${Date.now()}`,
            type: 'confirmed',
            title: "Booking Confirmed",
            message: `Your booking "${booking.title}" for ${booking.roomName} on ${booking.date} at ${booking.startTime} has been confirmed.`,
            timestamp: new Date().toISOString(),
            read: false
        };
        setNotifications((prev) => [newNotification, ...prev]);
    };
    const cancelBooking = (bookingId) => {
        setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b)));
    };
    const markNotificationRead = (notificationId) => {
        setNotifications((prev) => prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n)));
    };
    const markAllRead = () => {
        setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    };
    const unreadCount = notifications.filter((n) => !n.read).length;
    return (_jsx(AppContext.Provider, { value: {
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
        }, children: children }));
};
export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error("useApp must be used within AppProvider");
    }
    return context;
};
