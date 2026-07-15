import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { BookingModal } from './BookingModal';
import { 
  Building2, 
  CheckCircle2, 
  CalendarDays, 
  Clock, 
  ChevronLeft, 
  ChevronRight,
  AlertCircle,
  XCircle
} from 'lucide-react';
import { Room, Booking } from '../data/mockData';

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

interface MiniCalendarProps {
  bookings: Booking[];
  onSelectBooking: (b: Booking) => void;
}

export const MiniCalendar: React.FC<MiniCalendarProps> = ({ bookings, onSelectBooking }) => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 6, 1));
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  const startDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevDaysInMonth = new Date(year, month, 0).getDate();
  
  const days: (number | null)[] = [];
  for (let i = 0; i < startDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const bookingsThisMonth = bookings.filter((b) => {
    const [bYear, bMonth] = b.date.split("-").map(Number);
    return bYear === year && (bMonth - 1) === month && b.status !== "cancelled";
  });

  const bookedDays = new Set(
    bookingsThisMonth.map((b) => parseInt(b.date.split("-")[2]))
  );

  const today = new Date();

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-900" style={{ fontSize: "15px", fontWeight: 600 }}>
          {months[month]} {year}
        </h3>
        <div className="flex gap-1">
          <button 
            onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
            className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-500"
          >
            <ChevronLeft size={14} />
          </button>
          <button 
            onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
            className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-500"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-7 gap-1">
        {weekdays.map((day) => (
          <div key={day} className="text-center text-gray-400 pb-1" style={{ fontSize: "11px", fontWeight: 500 }}>
            {day}
          </div>
        ))}
        {days.map((day, idx) => {
          const isToday = day !== null && today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;
          const isBooked = day !== null && bookedDays.has(day);
          
          return (
            <div
              key={idx}
              className={`aspect-square flex flex-col items-center justify-center rounded-lg relative ${
                day === null 
                  ? "" 
                  : isToday 
                    ? "bg-[#2563EB] text-white" 
                    : "hover:bg-gray-50 cursor-pointer text-gray-700"
              }`}
              onClick={() => {
                if (day !== null && isBooked) {
                  const dayString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                  const bookingForDay = bookingsThisMonth.find((b) => b.date === dayString);
                  if (bookingForDay) onSelectBooking(bookingForDay);
                }
              }}
            >
              {day !== null && (
                <>
                  <span style={{ fontSize: "12px", fontWeight: isToday ? 600 : 400 }}>{day}</span>
                  {isBooked && !isToday && (
                    <span className="w-1 h-1 rounded-full bg-[#2563EB] mt-0.5"></span>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const Dashboard: React.FC = () => {
  const { bookings, rooms } = useApp();
  const navigate = useNavigate();
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  
  const todayDate = "2026-07-10";
  const todayBookings = bookings.filter((b) => b.date === todayDate && b.status !== "cancelled");
  const availableRoomsCount = rooms.filter((r) => r.status === "available").length;
  const upcomingMeetings = bookings.filter((b) => b.date > todayDate && b.status === "confirmed");

  const stats = [
    {
      label: "Total Meeting Rooms",
      value: rooms.length,
      icon: Building2,
      color: "#2563EB",
      bg: "#EFF6FF",
      sub: "2 under maintenance"
    },
    {
      label: "Available Today",
      value: availableRoomsCount,
      icon: CheckCircle2,
      color: "#10B981",
      bg: "#ECFDF5",
      sub: `${rooms.length - availableRoomsCount} occupied`
    },
    {
      label: "Meetings Today",
      value: todayBookings.length,
      icon: CalendarDays,
      color: "#F59E0B",
      bg: "#FFFBEB",
      sub: "Scheduled for today"
    },
    {
      label: "Upcoming Meetings",
      value: upcomingMeetings.length,
      icon: Clock,
      color: "#8B5CF6",
      bg: "#F5F3FF",
      sub: "This week"
    }
  ];

  return (
    <div className="p-6 max-w-screen-xl mx-auto">
      <div className="mb-6">
        <h1 className="text-gray-900 mb-1" style={{ fontSize: "22px", fontWeight: 700 }}>Dashboard</h1>
        <p className="text-gray-500 text-sm">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: stat.bg }}
              >
                <stat.icon size={20} style={{ color: stat.color }} />
              </div>
            </div>
            <div className="text-gray-900 mb-0.5" style={{ fontSize: "28px", fontWeight: 700, lineHeight: 1 }}>{stat.value}</div>
            <div className="text-gray-700 text-sm font-medium mb-1">{stat.label}</div>
            <div className="text-gray-400" style={{ fontSize: "12px" }}>{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          {/* Mini Calendar Card */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <MiniCalendar bookings={bookings} onSelectBooking={(b) => setSelectedBooking(b)} />
          </div>

          {/* Room Availability Card */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900" style={{ fontSize: "15px", fontWeight: 600 }}>Room Availability</h3>
              <button 
                onClick={() => navigate("/rooms")}
                className="text-[#2563EB] text-sm hover:underline"
              >
                View all
              </button>
            </div>
            <div className="space-y-2">
              {rooms.slice(0, 6).map((room) => (
                <div key={room.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    room.status === "available" 
                      ? "bg-emerald-500" 
                      : room.status === "occupied" 
                        ? "bg-red-400" 
                        : "bg-yellow-400"
                  }`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-800 text-sm font-medium truncate">{room.name}</p>
                    <p className="text-gray-400" style={{ fontSize: "12px" }}>
                      {room.floor} · Capacity {room.capacity}
                    </p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    room.status === "available" 
                      ? "bg-emerald-50 text-emerald-600" 
                      : room.status === "occupied" 
                        ? "bg-red-50 text-red-500" 
                        : "bg-yellow-50 text-yellow-600"
                  }`} style={{ fontSize: "11px" }}>
                    {room.status.charAt(0).toUpperCase() + room.status.slice(1)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Today's Schedule Card */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900" style={{ fontSize: "15px", fontWeight: 600 }}>Today's Schedule</h3>
            <span className="text-gray-400 text-xs">July 10</span>
          </div>

          {todayBookings.length === 0 ? (
            <div className="text-center py-12 text-gray-400 my-auto">
              <CalendarDays size={32} className="mx-auto mb-3 opacity-40" />
              <p className="text-sm">No meetings today</p>
            </div>
          ) : (
            <div className="space-y-3 overflow-y-auto pr-1 max-h-[400px]">
              {todayBookings.sort((a, b) => a.startTime.localeCompare(b.startTime)).map((b) => (
                <button
                  key={b.id}
                  onClick={() => setSelectedBooking(b)}
                  className="w-full text-left p-4 rounded-xl border border-gray-100 hover:border-[#2563EB]/20 hover:bg-blue-50/50 transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-1 h-10 rounded-full bg-[#2563EB] flex-shrink-0 mt-0.5"></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-900 font-medium text-sm truncate">{b.title}</p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <Clock size={11} className="text-gray-400" />
                        <span className="text-gray-500" style={{ fontSize: "12px" }}>
                          {b.startTime} – {b.endTime}
                        </span>
                      </div>
                      <p className="text-gray-400 text-xs mt-1 truncate">{b.roomName} · {b.floor}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedBooking && (
        <BookingModal booking={selectedBooking} onClose={() => setSelectedBooking(null)} />
      )}
    </div>
  );
};
