import React from 'react';
import { useApp } from '../context/AppContext';
import { Booking } from '../data/mockData';
import { toast } from 'sonner';
import { MapPin, Calendar, Clock, User, FileText, Users, Monitor, Tag, X, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';

interface QRCodeProps {
  value: string;
}

export const QRCode: React.FC<QRCodeProps> = ({ value }) => {
  const grid = Array.from(
    { length: 9 },
    (_, r) => Array.from({ length: 9 }, (__, c) => (value.charCodeAt((r * 9 + c) % value.length) + r * 3 + c * 7) % 3 === 0)
  );

  return (
    <div className="inline-flex flex-col gap-0.5 p-3 bg-white border border-gray-100 rounded-xl">
      {grid.map((row, rIdx) => (
        <div key={rIdx} className="flex gap-0.5">
          {row.map((active, cIdx) => (
            <div
              key={cIdx}
              className={`w-4 h-4 rounded-sm ${active ? "bg-gray-900" : "bg-gray-100"}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

interface BookingModalProps {
  booking: Booking;
  onClose: () => void;
}

const statusConfig = {
  confirmed: { 
    icon: <CheckCircle2 size={14} className="text-emerald-600" />, 
    color: "text-emerald-600", 
    bg: "bg-emerald-50", 
    label: "Confirmed" 
  },
  pending: { 
    icon: <AlertCircle size={14} className="text-yellow-600" />, 
    color: "text-yellow-600", 
    bg: "bg-yellow-50", 
    label: "Pending Approval" 
  },
  cancelled: { 
    icon: <XCircle size={14} className="text-red-500" />, 
    color: "text-red-500", 
    bg: "bg-red-50", 
    label: "Cancelled" 
  }
};

export const BookingModal: React.FC<BookingModalProps> = ({ booking, onClose }) => {
  const { cancelBooking } = useApp();
  const config = statusConfig[booking.status] ?? statusConfig.confirmed;

  const handleCancel = () => {
    cancelBooking(booking.id);
    toast.error("Booking cancelled.");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-gray-100">
          <div>
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg mb-2 ${config.bg} ${config.color}`}>
              {config.icon}
              <span style={{ fontSize: "12px", fontWeight: 600 }}>{config.label}</span>
            </div>
            <h2 className="text-gray-900" style={{ fontSize: "18px", fontWeight: 700, lineHeight: "1.3" }}>
              {booking.title}
            </h2>
            <p className="text-gray-400 text-sm mt-0.5">
              Booking ID: {booking.id}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-xl hover:bg-gray-100 flex items-center justify-center text-gray-400 transition-colors flex-shrink-0"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {/* Room */}
            <div className="flex items-start gap-2.5 p-3 bg-gray-50 rounded-xl">
              <MapPin size={15} className="text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-gray-400" style={{ fontSize: "11px", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em" }}>Room</p>
                <p className="text-gray-900 text-sm font-medium">{booking.roomName}</p>
                <p className="text-gray-400" style={{ fontSize: "12px" }}>{booking.floor}</p>
              </div>
            </div>

            {/* Date */}
            <div className="flex items-start gap-2.5 p-3 bg-gray-50 rounded-xl">
              <Calendar size={15} className="text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-gray-400" style={{ fontSize: "11px", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em" }}>Date</p>
                <p className="text-gray-900 text-sm font-medium">{booking.date}</p>
              </div>
            </div>

            {/* Time */}
            <div className="flex items-start gap-2.5 p-3 bg-gray-50 rounded-xl">
              <Clock size={15} className="text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-gray-400" style={{ fontSize: "11px", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em" }}>Time</p>
                <p className="text-gray-900 text-sm font-medium">{booking.startTime} – {booking.endTime}</p>
              </div>
            </div>

            {/* Organizer */}
            <div className="flex items-start gap-2.5 p-3 bg-gray-50 rounded-xl">
              <User size={15} className="text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-gray-400" style={{ fontSize: "11px", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em" }}>Organizer</p>
                <p className="text-gray-900 text-sm font-medium">{booking.organizer}</p>
              </div>
            </div>
          </div>

          {/* Purpose */}
          <div>
            <div className="flex items-center gap-1.5 mb-1.5">
              <FileText size={13} className="text-gray-400" />
              <span className="text-gray-500 text-xs font-medium uppercase tracking-wide">Purpose</span>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed bg-gray-50 rounded-xl p-3">{booking.purpose}</p>
          </div>

          {/* Participants */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <Users size={13} className="text-gray-400" />
              <span className="text-gray-500 text-xs font-medium uppercase tracking-wide">
                Participants ({booking.participants.length})
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {booking.participants.map((p, idx) => (
                <span key={idx} className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-lg" style={{ fontSize: "12px" }}>
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Equipment */}
          {booking.equipment.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <Monitor size={13} className="text-gray-400" />
                <span className="text-gray-500 text-xs font-medium uppercase tracking-wide">Equipment</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {booking.equipment.map((eq, idx) => (
                  <span key={idx} className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-lg" style={{ fontSize: "12px" }}>
                    {eq}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Type */}
          <div className="flex items-center gap-2">
            <Tag size={13} className="text-gray-400" />
            <span className="text-gray-500 text-xs font-medium uppercase tracking-wide">Type:</span>
            <span className="text-gray-700 text-sm">{booking.type}</span>
          </div>

          {/* Notes */}
          {booking.notes && (
            <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl">
              <p className="text-amber-700 text-sm">{booking.notes}</p>
            </div>
          )}

          {/* QR Code Entrance Scan */}
          <div className="flex flex-col items-center py-2 border-t border-gray-100 pt-4">
            <p className="text-gray-400 text-xs mb-3">Scan QR code at the room entrance</p>
            <QRCode value={booking.id} />
            <p className="text-gray-300 text-xs mt-2 font-mono">{booking.id}</p>
          </div>
        </div>

        {/* Actions */}
        {booking.status !== "cancelled" && (
          <div className="flex gap-3 p-6 pt-0">
            <button 
              onClick={onClose}
              className="flex-1 h-10 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Edit Booking
            </button>
            <button 
              onClick={handleCancel}
              className="flex-1 h-10 bg-red-500 hover:bg-red-600 text-white rounded-xl text-sm font-medium transition-colors"
            >
              Cancel Booking
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
