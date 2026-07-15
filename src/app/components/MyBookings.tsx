import { useState } from 'react';
import { useApp, Booking } from '../context/AppContext';
import { Search, Calendar, MapPin, Clock, ArrowRight } from 'lucide-react';
import { BookingModal } from './BookingModal';

export function MyBookings() {
  const { bookings, cancelBooking, approveBooking, user } = useApp();
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('All');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const filtered = bookings.filter((b) => {
    if (tab !== 'All' && b.status !== tab.toLowerCase()) return false;
    if (search) {
      const q = search.toLowerCase();
      return b.title.toLowerCase().includes(q) || b.roomName.toLowerCase().includes(q) || b.id.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="p-6 max-w-screen-xl mx-auto space-y-6">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-950">My Bookings</h1>
        <p className="text-gray-500 text-sm">Manage and track your scheduled room reservations.</p>
      </div>

      {/* Filters Bar */}
      <div className="bg-white rounded-3xl border border-gray-150 p-4 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex bg-gray-50 p-1.5 rounded-2xl w-full md:w-auto border border-gray-100/50">
          {['All', 'Confirmed', 'Pending', 'Cancelled'].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 md:flex-none px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                tab === t
                  ? 'bg-white text-[#e11d48] shadow-sm border border-gray-100/30'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
          <input
            type="text"
            placeholder="Search by title or room..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-10 pr-4 bg-gray-50 border border-gray-150 rounded-2xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#e11d48] transition-colors"
          />
        </div>
      </div>

      {/* Bookings Table Container */}
      <div className="bg-white rounded-3xl border border-gray-150 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-150 bg-gray-50/50 text-gray-400 font-bold uppercase tracking-wider text-2xs" style={{ fontSize: '10px' }}>
                <th className="text-left px-6 py-4">Booking ID</th>
                <th className="text-left px-6 py-4">Meeting Title</th>
                <th className="text-left px-6 py-4">Room</th>
                <th className="text-left px-6 py-4">Date & Time</th>
                <th className="text-left px-6 py-4">Status</th>
                <th className="text-center px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-16 text-gray-400">
                    No bookings found matching filters.
                  </td>
                </tr>
              ) : (
                filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-gray-50/30 transition-all">
                    <td className="px-6 py-4 font-mono text-xs text-gray-500">{b.id}</td>
                    <td className="px-6 py-4 font-bold text-gray-900">
                      <button
                        onClick={() => setSelectedBooking(b)}
                        className="text-[#e11d48] hover:underline font-bold text-left focus:outline-none"
                      >
                        {b.title}
                      </button>
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-800">
                      {b.roomName}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-gray-900 font-medium">
                        <span>{b.date}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-400 text-xs mt-0.5">
                        <Clock size={11} />
                        <span>{b.timeStart || '09:00'} - {b.timeEnd || '10:00'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-2xs font-extrabold uppercase border ${
                        b.status === 'confirmed'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                          : b.status === 'pending'
                          ? 'bg-yellow-50 text-yellow-700 border-yellow-100'
                          : 'bg-red-50 text-red-600 border-red-100'
                      }`} style={{ fontSize: '9px' }}>
                        {b.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex gap-2 justify-center">
                      {b.status === 'pending' && user && (user.role === 'Admin' || user.role === 'Manager') && (
                        <button
                          onClick={() => approveBooking(b.id)}
                          className="px-3 py-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border border-emerald-100 rounded-xl text-xs font-bold transition-colors"
                        >
                          Approve
                        </button>
                      )}
                      {b.status !== 'cancelled' ? (
                        <button
                          onClick={() => cancelBooking(b.id)}
                          className="px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100/70 border border-red-100 rounded-xl text-xs font-bold transition-colors"
                        >
                          Cancel
                        </button>
                      ) : (
                        <span className="text-gray-400 text-xs">Cancelled</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Booking Details Overlay Modal */}
      {selectedBooking && (
        <BookingModal booking={selectedBooking} onClose={() => setSelectedBooking(null)} />
      )}
    </div>
  );
}
