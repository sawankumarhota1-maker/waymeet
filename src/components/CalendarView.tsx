import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BookingModal } from './BookingModal';
import { ChevronLeft, ChevronRight, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';
import { Booking } from '../data/mockData';

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const CalendarView: React.FC = () => {
  const { bookings } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 6, 1));
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const startDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevDaysInMonth = new Date(year, month, 0).getDate();

  const today = new Date();
  const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const getBookingsForDay = (day: number) => {
    const dayStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return bookings.filter((b) => b.date === dayStr);
  };

  const getDayString = (day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const totalGridSlots = 42;
  const gridDays: { day: number; currentMonth: boolean }[] = [];

  // Previous month padding days
  for (let i = 0; i < startDay; i++) {
    gridDays.push({ day: prevDaysInMonth - startDay + 1 + i, currentMonth: false });
  }

  // Current month days
  for (let i = 1; i <= daysInMonth; i++) {
    gridDays.push({ day: i, currentMonth: true });
  }

  // Next month padding days
  const remainingSlots = totalGridSlots - gridDays.length;
  for (let i = 1; i <= remainingSlots; i++) {
    gridDays.push({ day: i, currentMonth: false });
  }

  // Chunk grid into weeks (rows of 7)
  const weeks: typeof gridDays[] = [];
  for (let i = 0; i < 6; i++) {
    weeks.push(gridDays.slice(i * 7, i * 7 + 7));
  }

  const getStatusLegendColor = (status: string) => {
    switch (status) {
      case "confirmed": return "bg-[#2563EB]";
      case "pending": return "bg-yellow-400";
      case "cancelled": return "bg-gray-300";
      default: return "bg-gray-100";
    }
  };

  const getDayBookingClass = (status: string) => {
    switch (status) {
      case "confirmed": return "bg-[#2563EB] text-white";
      case "pending": return "bg-yellow-400 text-white";
      case "cancelled": return "bg-gray-300 text-gray-600 line-through";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="p-6 max-w-screen-xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 mb-1" style={{ fontSize: "22px", fontWeight: 700 }}>Calendar</h1>
          <p className="text-gray-500 text-sm">View all room bookings by month</p>
        </div>

        {/* Legend & Month Controls */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-4 mr-4">
            {[
              { label: "Confirmed", key: "confirmed" },
              { label: "Pending", key: "pending" },
              { label: "Cancelled", key: "cancelled" }
            ].map((legend) => (
              <div key={legend.key} className="flex items-center gap-1.5">
                <div className={`w-3 h-3 rounded ${getStatusLegendColor(legend.key)}`}></div>
                <span className="text-xs text-gray-500">{legend.label}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-sm">
            <button
              onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
              className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center"
            >
              <ChevronLeft size={16} className="text-gray-600" />
            </button>
            <span 
              className="text-gray-900 font-semibold px-2" 
              style={{ fontSize: "15px", minWidth: "140px", textAlign: "center" }}
            >
              {months[month]} {year}
            </span>
            <button
              onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
              className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center"
            >
              <ChevronRight size={16} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Weekday headers */}
        <div className="grid grid-cols-7 border-b border-gray-100 bg-gray-50/50">
          {weekdays.map((day) => (
            <div 
              key={day} 
              className="py-3 text-center text-gray-400 border-r border-gray-50 last:border-r-0"
              style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="divide-y divide-gray-50">
          {weeks.map((week, wIdx) => (
            <div key={wIdx} className="grid grid-cols-7 divide-x divide-gray-50">
              {week.map((dayObj, dIdx) => {
                const dayDateStr = dayObj.currentMonth ? getDayString(dayObj.day) : null;
                const dayBookings = dayObj.currentMonth ? getBookingsForDay(dayObj.day) : [];
                const isToday = dayDateStr === todayString;

                return (
                  <div
                    key={dIdx}
                    className={`min-h-[120px] p-2 flex flex-col justify-between ${
                      dayObj.currentMonth ? "bg-white" : "bg-gray-50/50"
                    }`}
                  >
                    {/* Day Number */}
                    <div className="flex justify-between items-start">
                      <div 
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-medium ${
                          isToday 
                            ? "bg-[#2563EB] text-white font-bold" 
                            : dayObj.currentMonth 
                              ? "text-gray-700" 
                              : "text-gray-300"
                        }`}
                      >
                        {dayObj.day}
                      </div>
                    </div>

                    {/* Bookings list (max 3 show) */}
                    <div className="space-y-1 mt-2 flex-1 overflow-y-auto">
                      {dayBookings.slice(0, 3).map((b) => (
                        <button
                          key={b.id}
                          onClick={() => setSelectedBooking(b)}
                          className={`w-full text-left px-2 py-1 rounded text-xs truncate transition-opacity hover:opacity-85 font-medium ${getDayBookingClass(b.status)}`}
                          title={`${b.title} (${b.startTime} - ${b.endTime})`}
                        >
                          {b.startTime} {b.title}
                        </button>
                      ))}
                      {dayBookings.length > 3 && (
                        <div className="text-gray-400 text-center text-xs font-semibold py-0.5">
                          + {dayBookings.length - 3} more
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {selectedBooking && (
        <BookingModal booking={selectedBooking} onClose={() => setSelectedBooking(null)} />
      )}
    </div>
  );
};
