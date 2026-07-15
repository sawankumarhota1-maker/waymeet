import { ROOMS } from '../data/mockData';
import { MapPin, Users } from 'lucide-react';

export function RoomList() {
  return (
    <div className="p-6 max-w-screen-xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Meeting Rooms</h1>
        <p className="text-gray-600">Browse and view all available meeting rooms.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ROOMS.map((room) => (
          <div
            key={room.id}
            className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Room Header */}
            <div
              className={`h-32 bg-gradient-to-br ${
                room.status === 'available'
                  ? 'from-emerald-400 to-emerald-600'
                  : room.status === 'occupied'
                  ? 'from-red-400 to-red-600'
                  : 'from-yellow-400 to-yellow-600'
              }`}
            />

            {/* Room Info */}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{room.name}</h3>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin size={16} />
                  <span className="text-sm">{room.floor}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Users size={16} />
                  <span className="text-sm">Capacity: {room.capacity}</span>
                </div>
              </div>

              {/* Facilities */}
              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-2">Facilities:</p>
                <div className="flex flex-wrap gap-1">
                  {room.facilities.map((facility) => (
                    <span
                      key={facility}
                      className="px-2 py-1 bg-primary-50 text-primary-600 rounded text-xs"
                    >
                      {facility}
                    </span>
                  ))}
                </div>
              </div>

              {/* Status & Button */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${
                    room.status === 'available'
                      ? 'bg-emerald-50 text-emerald-600'
                      : room.status === 'occupied'
                      ? 'bg-red-50 text-red-600'
                      : 'bg-yellow-50 text-yellow-600'
                  }`}
                >
                  {room.status.charAt(0).toUpperCase() + room.status.slice(1)}
                </span>
                <button
                  disabled={room.status !== 'available'}
                  className="px-3 py-1.5 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
