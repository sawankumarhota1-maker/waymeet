import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BookingModal } from './BookingModal';
import { toast } from 'sonner';
import { Search, ChevronDown } from 'lucide-react';
import { Booking } from '../data/mockData';

const filterTabs = ["All", "Confirmed", "Pending", "Cancelled"];

export const MyBookings: React.FC = () => {
  const { bookings, cancelBooking } = useApp();
  const [searchVal, setSearchVal] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  
  const [sortField, setSortField] = useState<keyof Booking>("date");
  const [sortAsc, setSortAsc] = useState(false);

  const toggleSort = (field: keyof Booking) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const handleCancel = (bookingId: string) => {
    cancelBooking(bookingId);
    toast.error("Booking cancelled.");
  };

  const filteredBookings = bookings
    .filter((b) => {
      // Tab filter
      if (activeTab !== "All" && b.status !== activeTab.toLowerCase()) return false;
      
      // Search filter
      if (searchVal) {
        const query = searchVal.toLowerCase();
        return (
          b.title.toLowerCase().includes(query) ||
          b.roomName.toLowerCase().includes(query) ||
          b.id.toLowerCase().includes(query)
        );
      }
      return true;
    })
    .sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];

      if (typeof valA === "string" && typeof valB === "string") {
        return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      return 0;
    });

  const stats = {
    All: bookings.length,
    Confirmed: bookings.filter((b) => b.status === "confirmed").length,
    Pending: bookings.filter((b) => b.status === "pending").length,
    Cancelled: bookings.filter((b) => b.status === "cancelled").length
  };

  return (
    <div className="p-6 max-w-screen-xl mx-auto">
      <div className="mb-6">
        <h1 className="text-gray-900 mb-1" style={{ fontSize: "22px", fontWeight: 700 }}>My Bookings</h1>
        <p className="text-gray-500 text-sm">Manage all your meeting room reservations.</p>
      </div>

      {/* Filter Tabs & Search Header */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-4">
        <div className="flex items-center gap-4 flex-wrap">
          {/* Tabs */}
          <div className="flex gap-1 bg-gray-50 p-1 rounded-xl">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors font-medium flex items-center gap-1.5 ${
                  activeTab === tab 
                    ? "bg-white text-[#2563EB] shadow-sm" 
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                  activeTab === tab ? "bg-[#2563EB]/10 text-[#2563EB]" : "bg-gray-200 text-gray-500"
                }`} style={{ fontSize: "11px" }}>
                  {stats[tab as keyof typeof stats]}
                </span>
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative flex-1 max-w-sm ml-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            <input
              type="text"
              placeholder="Search by title, room, or ID..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full h-9 pl-8 pr-4 rounded-xl bg-gray-50 border border-gray-100 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#2563EB]"
            />
          </div>
        </div>
      </div>

      {/* Table Data */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {filteredBookings.length === 0 ? (
          <div className="py-16 text-center text-gray-400">
            <p className="text-sm">No bookings found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  {[
                    { label: "Booking ID", field: "id" as const },
                    { label: "Meeting Title", field: "title" as const },
                    { label: "Room", field: "roomName" as const },
                    { label: "Date", field: "date" as const },
                    { label: "Time", field: "startTime" as const },
                    { label: "Status", field: "status" as const },
                    { label: "Actions", field: null }
                  ].map((header) => (
                    <th
                      key={header.label}
                      className={`text-left px-4 py-3 text-gray-400 bg-gray-50/50 ${
                        header.field ? "cursor-pointer hover:text-gray-600 select-none" : ""
                      }`}
                      style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em" }}
                      onClick={() => header.field && toggleSort(header.field)}
                    >
                      <div className="flex items-center gap-1">
                        {header.label}
                        {header.field && sortField === header.field && (
                          <ChevronDown size={12} className={`transition-transform ${sortAsc ? "rotate-180" : ""}`} />
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="px-4 py-3.5 text-gray-900 font-mono text-sm">{b.id}</td>
                    <td className="px-4 py-3.5">
                      <button 
                        onClick={() => setSelectedBooking(b)} 
                        className="text-[#2563EB] hover:underline font-semibold text-sm text-left block"
                      >
                        {b.title}
                      </button>
                      <span className="text-gray-400 text-xs mt-0.5 block truncate max-w-xs">{b.purpose}</span>
                    </td>
                    <td className="px-4 py-3.5 text-gray-600 text-sm">
                      <p className="font-medium text-gray-700">{b.roomName}</p>
                      <p className="text-xs text-gray-400">{b.floor}</p>
                    </td>
                    <td className="px-4 py-3.5 text-gray-600 text-sm">{b.date}</td>
                    <td className="px-4 py-3.5 text-gray-600 text-sm">{b.startTime} – {b.endTime}</td>
                    <td className="px-4 py-3.5">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider ${
                        b.status === "confirmed" 
                          ? "bg-emerald-50 text-emerald-600" 
                          : b.status === "pending" 
                            ? "bg-yellow-50 text-yellow-600" 
                            : "bg-red-50 text-red-500"
                      }`} style={{ fontSize: "10px" }}>
                        {b.status === "pending" ? "Pending Approval" : b.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      {b.status !== "cancelled" && (
                        <button
                          onClick={() => handleCancel(b.id)}
                          className="text-red-500 hover:text-red-700 hover:underline text-xs font-medium"
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedBooking && (
        <BookingModal booking={selectedBooking} onClose={() => setSelectedBooking(null)} />
      )}
    </div>
  );
};
