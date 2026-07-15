import { useState } from 'react';
import { useApp, Booking } from '../context/AppContext';
import { ROOMS } from '../data/mockData';
import { Users, DoorClosed, Calendar, TrendingUp, Clock, CalendarDays, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { BookingModal } from './BookingModal';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export function Dashboard() {
  const { bookings } = useApp();
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [currentDate, setCurrentDate] = useState(new Date(2026, 6, 10)); // Default to July 10, 2026

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const startDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = [];
  for (let i = 0; i < startDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const bookingsThisMonth = bookings.filter((b) => {
    const [bYear, bMonth] = b.date.split('-').map(Number);
    return bYear === year && (bMonth - 1) === month && b.status !== 'cancelled';
  });

  const bookedDays = new Set(bookingsThisMonth.map((b) => parseInt(b.date.split('-')[2])));

  const todayStr = '2026-07-10'; // Demo today date
  const todayBookings = bookings.filter((b) => b.date === todayStr && b.status !== 'cancelled');
  const availableRooms = ROOMS.filter((r) => r.status === 'available').length;
  const occupiedRooms = ROOMS.filter((r) => r.status === 'occupied').length;
  const totalCapacity = ROOMS.reduce((sum, r) => sum + r.capacity, 0);

  const stats = [
    { label: 'Available Rooms', value: availableRooms, max: ROOMS.length, desc: 'Rooms ready to book', icon: DoorClosed, bg: 'bg-emerald-50 text-emerald-600' },
    { label: 'Occupied Rooms', value: occupiedRooms, max: ROOMS.length, desc: 'Currently in use', icon: Users, bg: 'bg-red-50 text-red-500' },
    { label: 'Total Seat Capacity', value: totalCapacity, desc: 'Across all office zones', icon: TrendingUp, bg: 'bg-primary-50 text-primary-600' },
    { label: 'Today\'s Meetings', value: todayBookings.length, desc: 'Scheduled active events', icon: Calendar, bg: 'bg-purple-50 text-purple-600' },
  ];

  return (
    <div className="p-6 max-w-screen-xl mx-auto space-y-6">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-950">Dashboard</h1>
        <p className="text-gray-500 text-sm">Welcome back! Here's your workspace overview for today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white rounded-3xl border border-gray-150 p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.bg}`}>
                <Icon size={20} />
              </div>
              <div className="text-gray-950 text-3xl font-extrabold mb-1">
                {s.value}
                {s.max && <span className="text-gray-400 text-lg font-bold">/{s.max}</span>}
              </div>
              <div className="text-gray-800 font-bold text-sm mb-0.5">{s.label}</div>
              <div className="text-gray-400 text-xs">{s.desc}</div>
            </div>
          );
        })}
      </div>

      {/* Grid panels */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          {/* Mini Calendar Card */}
          <div className="bg-white rounded-3xl border border-gray-150 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-gray-950 font-bold text-base">{MONTHS[month]} {year}</h3>
              <div className="flex gap-1.5">
                <button
                  onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
                  className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-500"
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
                  className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-500"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-1">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <div key={d} className="text-center text-gray-400 pb-2 text-xs font-semibold uppercase">{d}</div>
              ))}
              {days.map((day, idx) => {
                const isToday = day === 10 && month === 6 && year === 2026;
                const isBooked = day !== null && bookedDays.has(day);

                return (
                  <div
                    key={idx}
                    className={`aspect-square flex flex-col items-center justify-center rounded-xl relative cursor-pointer text-xs font-medium transition-all ${
                      day === null
                        ? 'opacity-0 cursor-default'
                        : isToday
                        ? 'bg-[#e11d48] text-white font-bold shadow shadow-primary-200'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                    onClick={() => {
                      if (day !== null && isBooked) {
                        const dayString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                        const match = bookingsThisMonth.find((b) => b.date === dayString);
                        if (match) setSelectedBooking(match);
                      }
                    }}
                  >
                    {day !== null && (
                      <>
                        <span>{day}</span>
                        {isBooked && !isToday && <span className="w-1.5 h-1.5 rounded-full bg-[#e11d48] mt-0.5" />}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Room Availability Status Panel */}
          <div className="bg-white rounded-3xl border border-gray-150 p-6 shadow-sm">
            <h3 className="text-gray-950 font-bold text-base mb-4">Meeting Space Status</h3>
            <div className="space-y-3">
              {ROOMS.slice(0, 5).map((r) => (
                <div key={r.id} className="flex items-center justify-between p-3.5 hover:bg-gray-50/50 rounded-2xl border border-gray-50 transition-all">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-2.5 h-2.5 rounded-full ${
                      r.status === 'available' ? 'bg-emerald-500' : r.status === 'occupied' ? 'bg-red-400' : 'bg-yellow-400'
                    }`} />
                    <div className="min-w-0">
                      <p className="text-gray-950 font-bold text-sm truncate">{r.name}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{r.floor} · Max capacity: {r.capacity} people</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-lg font-bold border ${
                    r.status === 'available'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                      : r.status === 'occupied'
                      ? 'bg-red-50 text-red-600 border-red-100'
                      : 'bg-yellow-50 text-yellow-600 border-yellow-100'
                  }`} style={{ fontSize: '10px' }}>
                    {r.status.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Today's Schedule Card */}
        <div className="bg-white rounded-3xl border border-gray-150 p-6 shadow-sm flex flex-col min-h-[400px]">
          <h3 className="text-gray-950 font-bold text-base mb-4">Today's Schedule</h3>
          {todayBookings.length === 0 ? (
            <div className="text-center py-16 text-gray-400 my-auto">
              <CalendarDays className="mx-auto mb-3 opacity-40" size={36} />
              <p className="text-sm font-medium">No meetings scheduled for today.</p>
            </div>
          ) : (
            <div className="space-y-3 overflow-y-auto max-h-[460px] pr-1 scrollbar-thin flex-1">
              {todayBookings
                .sort((a, b) => (a.timeStart || '00:00').localeCompare(b.timeStart || '00:00'))
                .map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBooking(b)}
                    className="w-full text-left p-4 rounded-2xl border border-gray-100 bg-gray-50/20 hover:border-primary-500/20 hover:bg-primary-50/30 transition-all flex gap-3"
                  >
                    <div className="w-1.5 h-12 bg-[#e11d48] rounded-full flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-gray-950 font-bold text-sm truncate leading-snug">{b.title}</p>
                      <div className="flex items-center gap-1 text-gray-400 text-xs mt-1">
                        <Clock size={12} />
                        <span>{b.timeStart} - {b.timeEnd}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-400 text-xs mt-0.5 truncate">
                        <MapPin size={12} />
                        <span>{b.roomName}</span>
                      </div>
                    </div>
                  </button>
                ))}
            </div>
          )}
        </div>
      </div>

      {/* Booking Details Overlay Modal */}
      {selectedBooking && (
        <BookingModal booking={selectedBooking} onClose={() => setSelectedBooking(null)} />
      )}
    </div>
  );
}
