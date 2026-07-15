import { useState } from 'react';
import { ROOMS } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';
import { Calendar, Clock, Users } from 'lucide-react';

export function BookRoom() {
  const { addBooking } = useApp();
  const [formData, setFormData] = useState({
    title: '',
    roomId: '',
    date: '',
    startTime: '',
    endTime: '',
    participants: 1,
    attendanceMode: 'in-person' as 'in-person' | 'hybrid',
    virtualPlatform: 'google-meet' as 'google-meet' | 'zoom' | 'teams' | null,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedRoom = ROOMS.find((r) => r.id === formData.roomId);

    if (!selectedRoom) {
      toast.error('Please select a room');
      return;
    }

    const isHybrid = formData.attendanceMode === 'hybrid';
    const plat = isHybrid ? formData.virtualPlatform : null;
    let meetingUrl = null;
    if (isHybrid) {
      if (plat === 'google-meet') {
        meetingUrl = `https://meet.google.com/mock-meet-${Math.random().toString(36).substring(2, 7)}`;
      } else if (plat === 'zoom') {
        meetingUrl = `https://zoom.us/j/mock-zoom-${Math.random().toString(36).substring(2, 7)}`;
      } else {
        meetingUrl = `https://teams.microsoft.com/l/meetup-join/mock-teams-${Math.random().toString(36).substring(2, 7)}`;
      }
    }

    const booking = {
      id: `B${Date.now()}`,
      title: formData.title,
      roomName: selectedRoom.name,
      date: formData.date,
      organizer: 'Current User',
      status: 'pending' as const,
      timeStart: formData.startTime,
      timeEnd: formData.endTime,
      attendanceMode: formData.attendanceMode,
      virtualPlatform: plat,
      meetingUrl,
      virtualJoinedCount: 0,
      virtualAttendees: [],
      recordingUrl: null,
      attendanceReport: [],
      meetingNotes: ''
    };

    addBooking(booking);
    toast.success('Booking request submitted!');
    setFormData({
      title: '',
      roomId: '',
      date: '',
      startTime: '',
      endTime: '',
      participants: 1,
      attendanceMode: 'in-person',
      virtualPlatform: 'google-meet',
    });
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Book a Room</h1>
        <p className="text-gray-600">Reserve a meeting room for your team.</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Meeting Title */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Meeting Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="e.g., Team Standup"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Room Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Select Room
            </label>
            <select
              value={formData.roomId}
              onChange={(e) =>
                setFormData({ ...formData, roomId: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Choose a room</option>
              {ROOMS.filter((r) => r.status === 'available').map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name} - Capacity: {room.capacity}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2 flex items-center gap-2">
              <Calendar size={16} />
              Date
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Time Range */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2 flex items-center gap-2">
                <Clock size={16} />
                Start Time
              </label>
              <input
                type="time"
                value={formData.startTime}
                onChange={(e) =>
                  setFormData({ ...formData, startTime: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                End Time
              </label>
              <input
                type="time"
                value={formData.endTime}
                onChange={(e) =>
                  setFormData({ ...formData, endTime: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          {/* Participants */}
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2 flex items-center gap-2">
              <Users size={16} />
              Expected Participants
            </label>
            <input
              type="number"
              value={formData.participants}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  participants: parseInt(e.target.value),
                })
              }
              min="1"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Attendance Mode */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Attendance Mode
              </label>
              <select
                value={formData.attendanceMode}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    attendanceMode: e.target.value as 'in-person' | 'hybrid',
                  })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="in-person">In-Person Only</option>
                <option value="hybrid">Hybrid (In-Person + Virtual)</option>
              </select>
            </div>
            {formData.attendanceMode === 'hybrid' && (
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Meeting Platform
                </label>
                <select
                  value={formData.virtualPlatform || 'google-meet'}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      virtualPlatform: e.target.value as 'google-meet' | 'zoom' | 'teams',
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="google-meet">Google Meet</option>
                  <option value="zoom">Zoom Meeting</option>
                  <option value="teams">Microsoft Teams</option>
                </select>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
          >
            Book Room
          </button>
        </form>
      </div>
    </div>
  );
}
