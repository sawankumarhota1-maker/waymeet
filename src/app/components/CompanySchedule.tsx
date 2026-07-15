import { useState } from 'react';
import { useApp, Booking } from '../context/AppContext';
import { ROOMS } from '../data/mockData';
import { BookingModal } from './BookingModal';
import { Calendar, Filter, Users, Search, MapPin, Clock, ListFilter } from 'lucide-react';

export function CompanySchedule() {
  const { bookings } = useApp();
  const [viewMode, setViewMode] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  // Filters State
  const [searchRoom, setSearchRoom] = useState('');
  const [searchOrganizer, setSearchOrganizer] = useState('');
  const [filterFloor, setFilterFloor] = useState('All Floors');
  const [filterStatus, setFilterStatus] = useState('All');
  const [startDate, setStartDate] = useState('2026-07-10');
  const [endDate, setEndDate] = useState('2026-07-16');

  // Filtered Bookings
  const filteredBookings = bookings.filter((b) => {
    // Room name filter
    if (searchRoom && !b.roomName.toLowerCase().includes(searchRoom.toLowerCase())) return false;
    // Organizer filter
    if (searchOrganizer && !b.organizer.toLowerCase().includes(searchOrganizer.toLowerCase())) return false;
    // Floor filter (need to look up room floor from mockData ROOMS)
    const roomInfo = ROOMS.find((r) => r.name === b.roomName);
    if (filterFloor !== 'All Floors' && roomInfo?.floor !== filterFloor) return false;
    // Status filter
    if (filterStatus !== 'All' && b.status !== filterStatus.toLowerCase()) return false;
    // Date range filter
    if (b.date < startDate || b.date > endDate) return false;
    
    return true;
  });

  // Unique floors list for filtering
  const floors = ['All Floors', 'Floor 1', 'Floor 2', 'Floor 3', 'Floor 4', 'Floor 5'];

  // Color helper based on status and time
  const getBookingColorClass = (b: Booking) => {
    if (b.status === 'cancelled') {
      return 'bg-red-50 text-red-700 border-red-150';
    }
    if (b.status === 'pending') {
      return 'bg-yellow-50 text-yellow-750 border-yellow-150';
    }
    
    // Confirmed bookings: Check if it's ongoing (Occupied)
    // We treat confirmed bookings on July 10 (demo day) as ongoing for the daily view
    const isOngoing = b.date === '2026-07-10' && b.timeStart && b.timeEnd;
    if (isOngoing) {
      // Gray (Occupied)
      return 'bg-gray-100 text-gray-700 border-gray-250';
    }
    
    // Green (Confirmed)
    return 'bg-emerald-50 text-emerald-700 border-emerald-150';
  };

  const getBookingStatusLabel = (b: Booking) => {
    if (b.status === 'cancelled') return 'Cancelled';
    if (b.status === 'pending') return 'Pending';
    if (b.date === '2026-07-10' && b.status === 'confirmed') return 'Occupied';
    return 'Confirmed';
  };

  // 1. Daily View: Timeline Grid for 08:00 to 18:00 (10 columns)
  const renderDailyTimeline = () => {
    const hours = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
    
    // Get unique rooms present in filtered rooms
    const activeRooms = ROOMS.filter((r) => {
      if (searchRoom && !r.name.toLowerCase().includes(searchRoom.toLowerCase())) return false;
      if (filterFloor !== 'All Floors' && r.floor !== filterFloor) return false;
      return true;
    });

    return (
      <div className="bg-white rounded-3xl border border-gray-150 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[850px] divide-y divide-gray-100">
            {/* Hours Header Row */}
            <div className="flex bg-gray-50/50">
              <div className="w-48 p-4 font-bold text-xs uppercase text-gray-400 tracking-wider flex-shrink-0 border-r border-gray-100">
                Meeting Room
              </div>
              <div className="flex-1 grid grid-cols-10">
                {hours.map((h) => (
                  <div key={h} className="p-3 text-center text-xs font-semibold text-gray-400 border-r border-gray-100 last:border-r-0">
                    {h}
                  </div>
                ))}
              </div>
            </div>

            {/* Room Rows */}
            {activeRooms.map((room) => {
              // Find active bookings for this room today (July 10)
              const roomTodayBookings = filteredBookings.filter(
                (b) => b.roomName === room.name && b.date === '2026-07-10'
              );

              return (
                <div key={room.id} className="flex hover:bg-gray-50/10">
                  {/* Room metadata */}
                  <div className="w-48 p-4 border-r border-gray-100 flex-shrink-0 flex flex-col justify-center">
                    <p className="text-gray-900 font-bold text-sm truncate">{room.name}</p>
                    <p className="text-gray-400 text-2xs mt-0.5">{room.floor} · Cap: {room.capacity}</p>
                  </div>

                  {/* Booking Slots Grid */}
                  <div className="flex-1 grid grid-cols-10 relative min-h-[70px]">
                    {/* Hourly border slots */}
                    {hours.map((_, idx) => (
                      <div key={idx} className="border-r border-gray-100 last:border-r-0 h-full relative" />
                    ))}

                    {/* Booking Blocks overlays */}
                    {roomTodayBookings.map((b) => {
                      if (!b.timeStart || !b.timeEnd) return null;
                      const startH = parseInt(b.timeStart.split(':')[0]);
                      const endH = parseInt(b.timeEnd.split(':')[0]);
                      
                      const startCol = Math.max(0, startH - 8);
                      const endCol = Math.min(10, endH - 8);
                      const colSpan = Math.max(1, endCol - startCol);

                      // Calculate occupant seats percentage
                      const roomCapacity = room.capacity || 10;
                      const attendeeCount = b.participants?.length || 4;
                      const capacityPercent = Math.min(100, Math.round((attendeeCount / roomCapacity) * 100));

                      const colorClass = getBookingColorClass(b);
                      const statusLabel = getBookingStatusLabel(b);

                      return (
                        <button
                          key={b.id}
                          onClick={() => setSelectedBooking(b)}
                          className={`absolute top-2 bottom-2 rounded-2xl border p-2 text-left transition-all z-10 shadow-sm flex flex-col justify-between group overflow-hidden ${colorClass}`}
                          style={{
                            left: `${(startCol / 10) * 100}%`,
                            width: `${(colSpan / 10) * 100}%`,
                            marginLeft: '4px',
                            marginRight: '4px'
                          }}
                        >
                          <div className="min-w-0">
                            <p className="font-bold text-xs truncate leading-tight">{b.title}</p>
                            <p className="text-3xs opacity-80 truncate" style={{ fontSize: '9px' }}>
                              Org: {b.organizer} · {statusLabel}
                            </p>
                          </div>
                          <div className="flex items-center justify-between mt-1 text-3xs opacity-75">
                            <span className="flex items-center gap-0.5">
                              <Users size={10} />
                              {attendeeCount}/{roomCapacity}
                            </span>
                            <span className="font-mono">{capacityPercent}%</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // 2. Weekly View: Columns for a 7-day span
  const renderWeeklyGrid = () => {
    // Generate dates from July 10 to July 16, 2026
    const weekDates = [];
    const dateNames = ['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'];
    for (let i = 0; i < 7; i++) {
      const d = new Date(2026, 6, 10 + i);
      const str = d.toISOString().split('T')[0];
      weekDates.push({ dateStr: str, name: dateNames[i], day: d.getDate() });
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-7 gap-4">
        {weekDates.map((wDate) => {
          const dayBookings = filteredBookings.filter((b) => b.date === wDate.dateStr);

          return (
            <div key={wDate.dateStr} className="bg-white rounded-3xl border border-gray-150 p-4 shadow-sm flex flex-col min-h-[300px]">
              <div className="border-b border-gray-100 pb-2 mb-3 text-center">
                <p className="text-gray-400 text-2xs uppercase font-bold tracking-wider">{wDate.name}</p>
                <p className="text-gray-950 font-extrabold text-lg mt-0.5">{wDate.day}</p>
              </div>

              <div className="space-y-2 overflow-y-auto max-h-[400px] flex-1">
                {dayBookings.length === 0 ? (
                  <p className="text-gray-300 text-xs text-center py-8">No bookings</p>
                ) : (
                  dayBookings.map((b) => {
                    const colorClass = getBookingColorClass(b);
                    const roomInfo = ROOMS.find((r) => r.name === b.roomName);
                    const roomCapacity = roomInfo?.capacity || 10;
                    const attendeeCount = b.participants?.length || 4;

                    return (
                      <button
                        key={b.id}
                        onClick={() => setSelectedBooking(b)}
                        className={`w-full text-left p-3 rounded-2xl border transition-all flex flex-col gap-1.5 hover:shadow-md ${colorClass}`}
                      >
                        <p className="font-bold text-xs truncate leading-snug">{b.title}</p>
                        <div className="space-y-0.5">
                          <p className="text-3xs opacity-80 truncate" style={{ fontSize: '9px' }}>
                            📍 {b.roomName}
                          </p>
                          <p className="text-3xs opacity-80" style={{ fontSize: '9px' }}>
                            🕒 {b.timeStart} - {b.timeEnd}
                          </p>
                          <p className="text-3xs opacity-85 font-semibold flex items-center gap-1 mt-1" style={{ fontSize: '9px' }}>
                            <Users size={9} />
                            {attendeeCount} / {roomCapacity} seats
                          </p>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // 3. Monthly View: Standard Calendar grid
  const renderMonthlyCalendar = () => {
    // Month is fixed to July 2026 for demo consistency
    const year = 2026;
    const month = 6; // July
    const startDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevDaysInMonth = new Date(year, month, 0).getDate();

    const gridCells = [];
    for (let i = 0; i < startDay; i++) {
      gridCells.push({ day: prevDaysInMonth - startDay + 1 + i, currentMonth: false });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      gridCells.push({ day: i, currentMonth: true });
    }
    while (gridCells.length < 42) {
      gridCells.push({ day: gridCells.length - daysInMonth - startDay + 1, currentMonth: false });
    }

    const weeks = [];
    for (let i = 0; i < 6; i++) {
      weeks.push(gridCells.slice(i * 7, i * 7 + 7));
    }

    return (
      <div className="bg-white rounded-3xl border border-gray-150 shadow-sm overflow-hidden">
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
                const dayBookings = cell.currentMonth
                  ? filteredBookings.filter((b) => b.date === dayStr)
                  : [];

                return (
                  <div
                    key={cIdx}
                    className={`min-h-[110px] p-2 flex flex-col justify-between ${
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
                      {dayBookings.slice(0, 3).map((b) => {
                        const statusLabel = getBookingStatusLabel(b);
                        const isOccupied = statusLabel === 'Occupied';
                        const isPending = statusLabel === 'Pending';
                        const isCancelled = statusLabel === 'Cancelled';

                        const colorTheme = isCancelled
                          ? 'bg-red-500 text-white'
                          : isPending
                          ? 'bg-yellow-500 text-white'
                          : isOccupied
                          ? 'bg-gray-500 text-white'
                          : 'bg-emerald-600 text-white';

                        return (
                          <button
                            key={b.id}
                            onClick={() => setSelectedBooking(b)}
                            className={`w-full text-left px-1.5 py-0.5 rounded text-2xs truncate font-semibold transition-all ${colorTheme}`}
                            style={{ fontSize: '10px' }}
                          >
                            {b.timeStart || '09:00'} {b.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 max-w-screen-xl mx-auto space-y-6">
      {/* Page Title */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-950">Company Schedule</h1>
          <p className="text-gray-500 text-sm">Real-time schedule view across all meeting rooms.</p>
        </div>

        {/* View Mode Select */}
        <div className="flex bg-white border border-gray-150 p-1.5 rounded-2xl shadow-sm self-start">
          {['daily', 'weekly', 'monthly'].map((m) => (
            <button
              key={m}
              onClick={() => setViewMode(m as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all uppercase tracking-wider ${
                viewMode === m
                  ? 'bg-[#e11d48] text-white shadow shadow-primary-200'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Filters Box */}
      <div className="bg-white rounded-3xl border border-gray-150 p-5 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-gray-50 pb-2 mb-1">
          <Filter size={15} className="text-gray-500" />
          <h3 className="text-gray-800 font-bold text-sm">Filters</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Room Name Search */}
          <div className="space-y-1">
            <label className="text-2xs text-gray-400 uppercase font-bold tracking-wider">Search Room</label>
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={13} />
              <input
                type="text"
                placeholder="e.g. Boardroom..."
                value={searchRoom}
                onChange={(e) => setSearchRoom(e.target.value)}
                className="w-full h-9 pl-8 pr-3 bg-gray-50 border border-gray-150 rounded-xl text-xs focus:outline-none"
              />
            </div>
          </div>

          {/* Organizer Search */}
          <div className="space-y-1">
            <label className="text-2xs text-gray-400 uppercase font-bold tracking-wider">Organizer</label>
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={13} />
              <input
                type="text"
                placeholder="Organizer name..."
                value={searchOrganizer}
                onChange={(e) => setSearchOrganizer(e.target.value)}
                className="w-full h-9 pl-8 pr-3 bg-gray-50 border border-gray-150 rounded-xl text-xs focus:outline-none"
              />
            </div>
          </div>

          {/* Floor Select */}
          <div className="space-y-1">
            <label className="text-2xs text-gray-400 uppercase font-bold tracking-wider">Floor</label>
            <select
              value={filterFloor}
              onChange={(e) => setFilterFloor(e.target.value)}
              className="w-full h-9 px-3 bg-gray-50 border border-gray-150 rounded-xl text-xs focus:outline-none"
            >
              {floors.map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>

          {/* Status Select */}
          <div className="space-y-1">
            <label className="text-2xs text-gray-400 uppercase font-bold tracking-wider">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full h-9 px-3 bg-gray-50 border border-gray-150 rounded-xl text-xs focus:outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Confirmed">Confirmed/Occupied</option>
              <option value="Pending">Pending</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {/* Date Picker */}
          <div className="space-y-1">
            <label className="text-2xs text-gray-400 uppercase font-bold tracking-wider">Date range</label>
            <div className="flex items-center gap-1">
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full h-9 px-2 bg-gray-50 border border-gray-150 rounded-xl text-2xs focus:outline-none"
              />
              <span className="text-gray-300 text-xs">-</span>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full h-9 px-2 bg-gray-50 border border-gray-150 rounded-xl text-2xs focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main View Area */}
      <div>
        {viewMode === 'daily' && renderDailyTimeline()}
        {viewMode === 'weekly' && renderWeeklyGrid()}
        {viewMode === 'monthly' && renderMonthlyCalendar()}
      </div>

      {/* Booking Details Overlay Modal */}
      {selectedBooking && (
        <BookingModal booking={selectedBooking} onClose={() => setSelectedBooking(null)} />
      )}
    </div>
  );
}
