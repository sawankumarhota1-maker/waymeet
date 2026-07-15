import { useState } from 'react';
import { useApp, Booking } from '../context/AppContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BookingModal } from './BookingModal';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export function CalendarView() {
  const { bookings } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 6, 1)); // Default: July 2026
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const startDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevDaysInMonth = new Date(year, month, 0).getDate();

  const grid = [];
  // Previous month fill
  for (let i = 0; i < startDay; i++) {
    grid.push({ day: prevDaysInMonth - startDay + 1 + i, currentMonth: false });
  }
  // Current month fill
  for (let i = 1; i <= daysInMonth; i++) {
    grid.push({ day: i, currentMonth: true });
  }
  // Next month fill
  while (grid.length < 42) {
    grid.push({ day: grid.length - daysInMonth - startDay + 1, currentMonth: false });
  }

  const weeks = [];
  for (let i = 0; i < 6; i++) {
    weeks.push(grid.slice(i * 7, i * 7 + 7));
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  return (
    <div className="p-6 max-w-screen-xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Calendar</h1>
          <p className="text-gray-500 text-sm">Monthly Booking Grid Schedule</p>
        </div>
        <div className="flex items-center bg-white border border-gray-200 rounded-xl p-1.5 shadow-sm gap-2">
          <button
            onClick={handlePrevMonth}
            className="w-8 h-8 hover:bg-gray-150 flex items-center justify-center rounded-lg text-gray-500 transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-gray-800 font-bold px-2 w-32 text-center text-sm">
            {MONTHS[month]} {year}
          </span>
          <button
            onClick={handleNextMonth}
            className="w-8 h-8 hover:bg-gray-150 flex items-center justify-center rounded-lg text-gray-500 transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Grid Container */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="grid grid-cols-7 border-b border-gray-100 bg-gray-50/50">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div key={d} className="py-3 text-center text-gray-400 font-bold text-xs uppercase tracking-wider">
              {d}
            </div>
          ))}
        </div>
        <div className="divide-y divide-gray-50">
          {weeks.map((week, wIdx) => (
            <div key={wIdx} className="grid grid-cols-7 divide-x divide-gray-50">
              {week.map((cell, cIdx) => {
                const dayStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(cell.day).padStart(2, '0')}`;
                // Get active (not cancelled) bookings for this day
                const dayBookings = cell.currentMonth
                  ? bookings.filter((b) => b.date === dayStr && b.status !== 'cancelled')
                  : [];

                return (
                  <div
                    key={cIdx}
                    className={`min-h-[110px] p-2.5 flex flex-col justify-between transition-colors ${
                      cell.currentMonth ? 'bg-white' : 'bg-gray-50/40'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                        cell.currentMonth ? 'text-gray-700' : 'text-gray-300'
                      }`}
                    >
                      {cell.day}
                    </span>
                    <div className="space-y-1 mt-1 overflow-y-auto max-h-[75px] scrollbar-thin">
                      {dayBookings.slice(0, 3).map((b) => (
                        <button
                          key={b.id}
                          onClick={() => setSelectedBooking(b)}
                          className="w-full text-left px-2 py-1 rounded-lg text-2xs truncate font-semibold bg-primary-50 text-primary-700 border border-blue-100/50 hover:bg-primary-100/50 hover:border-blue-200/50 transition-all flex items-center gap-1"
                          style={{ fontSize: '10px' }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary-600 flex-shrink-0" />
                          <span className="truncate">{b.timeStart || '09:00'} {b.title}</span>
                        </button>
                      ))}
                      {dayBookings.length > 3 && (
                        <p className="text-gray-400 text-3xs font-semibold px-2" style={{ fontSize: '9px' }}>
                          +{dayBookings.length - 3} more
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Booking Details Overlay Modal */}
      {selectedBooking && (
        <BookingModal booking={selectedBooking} onClose={() => setSelectedBooking(null)} />
      )}
    </div>
  );
}
