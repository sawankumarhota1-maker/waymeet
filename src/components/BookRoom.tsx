import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { CheckCircle2, Building2, Calendar, Clock, User, FileText, Users, Monitor, AlignLeft, Tag } from 'lucide-react';
import { Booking } from '../data/mockData';

const meetingTypes = ["Project Meeting", "Client Meeting", "Interview", "Strategy Meeting", "Training", "Planning", "Workshop", "Other"];
const facilitiesList = ["Projector", "TV", "Whiteboard", "Video Conference", "Air Conditioning"];

export const BookRoom: React.FC = () => {
  const { addBooking, bookings, currentUser, rooms } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialRoomId = searchParams.get("roomId") ?? "";
  
  const [formData, setFormData] = useState({
    roomId: initialRoomId,
    title: "",
    purpose: "",
    date: "2026-07-10",
    startTime: "09:00",
    endTime: "10:00",
    participants: "",
    type: "",
    equipment: [] as string[],
    notes: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const selectedRoom = rooms.find((r) => r.id === formData.roomId);

  const toggleEquipment = (eq: string) => {
    setFormData((prev) => ({
      ...prev,
      equipment: prev.equipment.includes(eq) 
        ? prev.equipment.filter((e) => e !== eq) 
        : [...prev.equipment, eq]
    }));
  };

  const getConflictingBookings = () => {
    if (!formData.roomId || !formData.date) return [];
    return bookings.filter(
      (b) => b.roomId === formData.roomId && b.date === formData.date && b.status !== "cancelled"
    );
  };

  const isTimeSlotBooked = (time: string) => {
    return getConflictingBookings().some((b) => {
      return time >= b.startTime && time < b.endTime;
    });
  };

  const validateForm = () => {
    const errs: Record<string, string> = {};
    if (!formData.roomId) errs.roomId = "Please select a room";
    if (!formData.title.trim()) errs.title = "Meeting title is required";
    if (!formData.purpose.trim()) errs.purpose = "Purpose is required";
    if (!formData.date) errs.date = "Date is required";
    if (!formData.startTime) errs.startTime = "Start time is required";
    if (!formData.endTime) errs.endTime = "End time is required";
    if (formData.startTime >= formData.endTime) {
      errs.endTime = "End time must be after start time";
    }
    if (!formData.type) errs.type = "Meeting type is required";
    
    // Conflict Check
    const conflicts = getConflictingBookings().some((b) => {
      return (
        (formData.startTime >= b.startTime && formData.startTime < b.endTime) ||
        (formData.endTime > b.startTime && formData.endTime <= b.endTime) ||
        (formData.startTime <= b.startTime && formData.endTime >= b.endTime)
      );
    });
    
    if (conflicts) {
      errs.startTime = "This time slot conflicts with an existing booking";
    }

    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please resolve validation errors.");
      return;
    }

    if (!selectedRoom) return;

    const newBooking: Booking = {
      id: `BK-${String(Date.now()).slice(-6)}`,
      roomId: formData.roomId,
      roomName: selectedRoom.name,
      title: formData.title,
      purpose: formData.purpose,
      date: formData.date,
      startTime: formData.startTime,
      endTime: formData.endTime,
      participants: formData.participants.split(",").map((p) => p.trim()).filter(Boolean),
      type: formData.type,
      equipment: formData.equipment,
      notes: formData.notes,
      status: "confirmed" as const,
      organizer: currentUser.name,
      floor: selectedRoom.floor
    };

    addBooking(newBooking);
    setSuccess(true);
    toast.success("Room booked successfully!");
  };

  if (success) {
    return (
      <div className="p-6 max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[60vh]">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-12 text-center w-full">
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={32} className="text-emerald-500" />
          </div>
          <h2 className="text-gray-900 mb-2" style={{ fontSize: "22px", fontWeight: 700 }}>Booking Confirmed!</h2>
          <p className="text-gray-900 text-sm mb-1">
            <strong>{formData.title}</strong>
          </p>
          <p className="text-gray-400 text-sm mb-6">
            {selectedRoom?.name} · {formData.date} · {formData.startTime} – {formData.endTime}
          </p>
          
          <div className="flex gap-3 justify-center">
            <button 
              onClick={() => navigate("/my-bookings")}
              className="px-5 py-2.5 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              View My Bookings
            </button>
            <button 
              onClick={() => {
                setSuccess(false);
                setFormData({
                  roomId: "",
                  title: "",
                  purpose: "",
                  date: "2026-07-10",
                  startTime: "09:00",
                  endTime: "10:00",
                  participants: "",
                  type: "",
                  equipment: [],
                  notes: ""
                });
                setErrors({});
              }}
              className="px-5 py-2.5 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Book Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-screen-xl mx-auto">
      <div className="mb-6">
        <h1 className="text-gray-900 mb-1" style={{ fontSize: "22px", fontWeight: 700 }}>Book a Meeting Room</h1>
        <p className="text-gray-500 text-sm">Fill in the details to reserve your meeting space.</p>
      </div>

      <div className="flex gap-6 items-start">
        <form onSubmit={handleSubmit} className="flex-1">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
            {/* Room Selection */}
            <div className="space-y-2">
              <label className="text-sm text-gray-700 font-medium block">Select Room</label>
              <select
                value={formData.roomId}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, roomId: e.target.value }));
                  setErrors((prev) => ({ ...prev, roomId: "" }));
                }}
                className="w-full h-11 border border-gray-200 rounded-xl px-4 text-sm text-gray-700 bg-white focus:outline-none focus:border-[#2563EB]"
              >
                <option value="">-- Choose a Meeting Room --</option>
                {rooms.filter((r) => r.status !== "maintenance").map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name} ({room.floor} · Cap: {room.capacity})
                  </option>
                ))}
              </select>
              {errors.roomId && <p className="text-red-500 text-xs mt-1">{errors.roomId}</p>}
            </div>

            {/* Meeting Title */}
            <div className="space-y-2">
              <label className="text-sm text-gray-700 font-medium block">Meeting Title</label>
              <input
                type="text"
                placeholder="e.g. Project Kickoff"
                value={formData.title}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, title: e.target.value }));
                  setErrors((prev) => ({ ...prev, title: "" }));
                }}
                className="w-full h-11 border border-gray-200 rounded-xl px-4 text-sm text-gray-900 focus:outline-none focus:border-[#2563EB]"
              />
              {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
            </div>

            {/* Purpose */}
            <div className="space-y-2">
              <label className="text-sm text-gray-700 font-medium block">Purpose</label>
              <textarea
                placeholder="Describe the meeting objectives..."
                rows={3}
                value={formData.purpose}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, purpose: e.target.value }));
                  setErrors((prev) => ({ ...prev, purpose: "" }));
                }}
                className="w-full border border-gray-200 rounded-xl p-4 text-sm text-gray-900 focus:outline-none focus:border-[#2563EB] resize-none"
              />
              {errors.purpose && <p className="text-red-500 text-xs mt-1">{errors.purpose}</p>}
            </div>

            {/* Date & Time Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-gray-700 font-medium block">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, date: e.target.value }));
                    setErrors((prev) => ({ ...prev, date: "" }));
                  }}
                  className="w-full h-11 border border-gray-200 rounded-xl px-4 text-sm text-gray-900 focus:outline-none focus:border-[#2563EB]"
                />
                {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-700 font-medium block">Start Time</label>
                <input
                  type="time"
                  step="1800"
                  value={formData.startTime}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, startTime: e.target.value }));
                    setErrors((prev) => ({ ...prev, startTime: "" }));
                  }}
                  className="w-full h-11 border border-gray-200 rounded-xl px-4 text-sm text-gray-900 focus:outline-none focus:border-[#2563EB]"
                />
                {errors.startTime && <p className="text-red-500 text-xs mt-1">{errors.startTime}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm text-gray-700 font-medium block">End Time</label>
                <input
                  type="time"
                  step="1800"
                  value={formData.endTime}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, endTime: e.target.value }));
                    setErrors((prev) => ({ ...prev, endTime: "" }));
                  }}
                  className="w-full h-11 border border-gray-200 rounded-xl px-4 text-sm text-gray-900 focus:outline-none focus:border-[#2563EB]"
                />
                {errors.endTime && <p className="text-red-500 text-xs mt-1">{errors.endTime}</p>}
              </div>
            </div>

            {/* Participants */}
            <div className="space-y-2">
              <label className="text-sm text-gray-700 font-medium block">Participants (comma separated emails)</label>
              <input
                type="text"
                placeholder="e.g. rajesh@nalco.in, priya@nalco.in"
                value={formData.participants}
                onChange={(e) => setFormData((prev) => ({ ...prev, participants: e.target.value }))}
                className="w-full h-11 border border-gray-200 rounded-xl px-4 text-sm text-gray-900 focus:outline-none focus:border-[#2563EB]"
              />
            </div>

            {/* Meeting Type Selection */}
            <div className="space-y-2">
              <label className="text-sm text-gray-700 font-medium block">Meeting Type</label>
              <div className="flex flex-wrap gap-2">
                {meetingTypes.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, type: t }));
                      setErrors((prev) => ({ ...prev, type: "" }));
                    }}
                    className={`px-3 py-1.5 rounded-xl border text-sm font-medium transition-colors ${
                      formData.type === t 
                        ? "bg-[#2563EB] text-white border-[#2563EB]" 
                        : "border-gray-200 text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type}</p>}
            </div>

            {/* Equipment Selection */}
            <div className="space-y-2">
              <label className="text-sm text-gray-700 font-medium block">Required Equipment</label>
              <div className="flex flex-wrap gap-2">
                {facilitiesList.map((eq) => (
                  <button
                    key={eq}
                    type="button"
                    onClick={() => toggleEquipment(eq)}
                    className={`px-3 py-1.5 rounded-xl border text-sm font-medium transition-colors ${
                      formData.equipment.includes(eq) 
                        ? "bg-gray-700 text-white border-gray-700" 
                        : "border-gray-200 text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {eq}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <label className="text-sm text-gray-700 font-medium block">Special Notes (Optional)</label>
              <input
                type="text"
                placeholder="e.g. Tea/Coffee service required at 10 AM"
                value={formData.notes}
                onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                className="w-full h-11 border border-gray-200 rounded-xl px-4 text-sm text-gray-900 focus:outline-none focus:border-[#2563EB]"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full h-11 bg-[#2563EB] hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors flex items-center justify-center shadow-lg shadow-blue-100"
            >
              Confirm Booking
            </button>
          </div>
        </form>

        {/* Selected Room Details Preview Card (Sticky) */}
        {selectedRoom && (
          <aside className="w-80 flex-shrink-0 bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden sticky top-24">
            <div className="h-40 relative">
              <img src={selectedRoom.image} alt={selectedRoom.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-5 space-y-4">
              <div>
                <h3 className="text-gray-900 font-bold text-base">{selectedRoom.name}</h3>
                <p className="text-gray-400 text-xs mt-0.5">{selectedRoom.floor}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm border-t border-b border-gray-100 py-3">
                <div>
                  <span className="text-gray-400 text-xs block">Capacity</span>
                  <strong className="text-gray-800">{selectedRoom.capacity} People</strong>
                </div>
                <div>
                  <span className="text-gray-400 text-xs block">Status</span>
                  <span className="text-emerald-600 font-semibold">Available</span>
                </div>
              </div>
              <div>
                <span className="text-gray-400 text-xs block mb-1.5 font-medium">Included Facilities</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedRoom.facilities.map((fac) => (
                    <span key={fac} className="px-2 py-0.5 bg-gray-50 text-gray-500 rounded border border-gray-100 text-xs font-medium">
                      {fac}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
