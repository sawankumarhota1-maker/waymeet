import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Filter, Search, Wind } from 'lucide-react';
import { Room } from '../data/mockData';

const floors = ["All Floors", "Floor 1", "Floor 2", "Floor 3", "Floor 4", "Floor 5"];
const capacities = ["Any Capacity", "1–6", "7–15", "16–30", "30+"];
const facilities = ["Projector", "TV", "Whiteboard", "Video Conference", "Air Conditioning"];
const availabilities = ["All", "Available", "Occupied", "Maintenance"];

export const RoomList: React.FC = () => {
  const { rooms } = useApp();
  const navigate = useNavigate();

  const [searchVal, setSearchVal] = useState("");
  const [selectedFloor, setSelectedFloor] = useState("All Floors");
  const [selectedCapacity, setSelectedCapacity] = useState("Any Capacity");
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);
  const [selectedStatus, setSelectedStatus] = useState("All");

  const toggleFacility = (facility: string) => {
    setSelectedFacilities((prev) =>
      prev.includes(facility) ? prev.filter((f) => f !== facility) : [...prev, facility]
    );
  };

  const filteredRooms = rooms.filter((room) => {
    // Search Name Filter
    if (searchVal && !room.name.toLowerCase().includes(searchVal.toLowerCase())) return false;

    // Floor Filter
    if (selectedFloor !== "All Floors" && room.floor !== selectedFloor) return false;

    // Status Filter
    if (selectedStatus !== "All" && room.status !== selectedStatus.toLowerCase()) return false;

    // Capacity Filter
    if (selectedCapacity !== "Any Capacity") {
      let min = 0, max = Infinity;
      if (selectedCapacity === "30+") {
        min = 30;
      } else {
        const [capMin, capMax] = selectedCapacity.split("–").map(Number);
        min = capMin;
        max = capMax || Infinity;
      }
      if (room.capacity < min || room.capacity > max) return false;
    }

    // Facilities Filter
    if (selectedFacilities.length > 0 && !selectedFacilities.every((f) => room.facilities.includes(f))) {
      return false;
    }

    return true;
  });

  return (
    <div className="p-6 max-w-screen-xl mx-auto">
      <div className="mb-6">
        <h1 className="text-gray-900 mb-1" style={{ fontSize: "22px", fontWeight: 700 }}>Meeting Rooms</h1>
        <p className="text-gray-500 text-sm">{filteredRooms.length} rooms found</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Filters */}
        <aside className="w-56 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm sticky top-24 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Filter size={15} className="text-gray-500" />
              <span className="text-gray-900 text-sm font-semibold">Filters</span>
            </div>

            {/* Search Bar */}
            <div className="space-y-2">
              <label className="text-xs text-gray-500 font-medium block">Search</label>
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={13} />
                <input
                  type="text"
                  placeholder="Room name..."
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  className="w-full h-8 pl-8 pr-3 rounded-lg bg-gray-50 border border-gray-100 text-sm focus:outline-none focus:border-[#2563EB] text-gray-900 placeholder-gray-400"
                />
              </div>
            </div>

            {/* Floor Selection */}
            <div className="space-y-2">
              <label className="text-xs text-gray-500 font-medium block">Floor</label>
              <div className="space-y-1">
                {floors.map((floor) => (
                  <button
                    key={floor}
                    onClick={() => setSelectedFloor(floor)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors ${
                      selectedFloor === floor 
                        ? "bg-[#2563EB] text-white" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {floor}
                  </button>
                ))}
              </div>
            </div>

            {/* Capacity Selection */}
            <div className="space-y-2">
              <label className="text-xs text-gray-500 font-medium block">Capacity</label>
              <div className="space-y-1">
                {capacities.map((cap) => (
                  <button
                    key={cap}
                    onClick={() => setSelectedCapacity(cap)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors ${
                      selectedCapacity === cap 
                        ? "bg-[#2563EB] text-white" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {cap}
                  </button>
                ))}
              </div>
            </div>

            {/* Facilities Checkboxes */}
            <div className="space-y-2">
              <label className="text-xs text-gray-500 font-medium block">Equipment</label>
              <div className="space-y-1.5">
                {facilities.map((fac) => (
                  <label key={fac} className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={selectedFacilities.includes(fac)}
                      onChange={() => toggleFacility(fac)}
                      className="w-3.5 h-3.5 rounded accent-[#2563EB]"
                    />
                    <span className="text-sm text-gray-600">{fac}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="space-y-2">
              <label className="text-xs text-gray-500 font-medium block">Availability</label>
              <div className="space-y-1">
                {availabilities.map((avail) => (
                  <button
                    key={avail}
                    onClick={() => setSelectedStatus(avail)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors ${
                      selectedStatus === avail 
                        ? "bg-[#2563EB] text-white" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {avail}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Room Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 align-start h-fit">
          {filteredRooms.map((room) => (
            <div key={room.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="h-40 overflow-hidden relative bg-gray-100">
                <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
                <span className={`absolute top-3 right-3 text-xs px-2.5 py-1 rounded-full font-semibold shadow ${
                  room.status === "available" 
                    ? "bg-emerald-500 text-white" 
                    : room.status === "occupied" 
                      ? "bg-red-500 text-white" 
                      : "bg-yellow-500 text-white"
                }`}>
                  {room.status.charAt(0).toUpperCase() + room.status.slice(1)}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-gray-900 font-bold text-base mb-1">{room.name}</h3>
                  <p className="text-gray-400 text-xs mb-3">{room.floor} · Max {room.capacity} People</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {room.facilities.map((fac) => (
                      <span key={fac} className="px-2 py-0.5 bg-gray-50 text-gray-500 border border-gray-100 rounded-md text-xs font-medium">
                        {fac}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => navigate(`/book?roomId=${room.id}`)}
                  disabled={room.status === "maintenance"}
                  className="w-full h-9 bg-[#2563EB] hover:bg-blue-700 text-white disabled:bg-gray-100 disabled:text-gray-400 rounded-xl text-sm font-medium transition-colors"
                >
                  {room.status === "maintenance" ? "Under Maintenance" : "Book Room"}
                </button>
              </div>
            </div>
          ))}
          {filteredRooms.length === 0 && (
            <div className="col-span-full py-16 text-center text-gray-400">
              <p className="text-sm">No meeting rooms match your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
