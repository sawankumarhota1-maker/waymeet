import React, { useState, useRef } from 'react';
import { useApp, Booking, Attachment } from '../context/AppContext';
import { MapPin, Calendar, Clock, User, FileText, Users, X, MessageSquare, ThumbsUp, Send, Paperclip, Download, AlertCircle, FileSpreadsheet, Search, Video, Copy, ExternalLink, QrCode, Check, Notebook, Play, Sparkles } from 'lucide-react';

interface BookingModalProps {
  booking: Booking;
  onClose: () => void;
}

export function BookingModal({ booking, onClose }: BookingModalProps) {
  const { 
    cancelBooking, 
    user, 
    discussions, 
    sendMessage, 
    addReaction, 
    createPoll, 
    castVote, 
    toggleAgreement, 
    toggleRequire80Percent,
    joinVirtually,
    updateMeetingNotes
  } = useApp();

  const [activeTab, setActiveTab] = useState<'details' | 'discussion'>('details');

  const [meetingNotes, setMeetingNotes] = useState(booking.meetingNotes || '');
  const [copied, setCopied] = useState(false);
  const [playbackActive, setPlaybackActive] = useState(false);

  const getMeetingTimeStatus = () => {
    try {
      const now = new Date();
      const dateParts = booking.date.split('-');
      const startParts = (booking.timeStart || '09:00').split(':');
      const endParts = (booking.timeEnd || '10:00').split(':');
      
      const startTime = new Date(
        parseInt(dateParts[0]),
        parseInt(dateParts[1]) - 1,
        parseInt(dateParts[2]),
        parseInt(startParts[0]),
        parseInt(startParts[1])
      );
      
      const endTime = new Date(
        parseInt(dateParts[0]),
        parseInt(dateParts[1]) - 1,
        parseInt(dateParts[2]),
        parseInt(endParts[0]),
        parseInt(endParts[1])
      );

      if (now.getTime() < startTime.getTime()) {
        const diffMs = startTime.getTime() - now.getTime();
        return { status: 'upcoming', diffMs };
      } else if (now.getTime() >= startTime.getTime() && now.getTime() <= endTime.getTime()) {
        return { status: 'active', diffMs: 0 };
      } else {
        return { status: 'past', diffMs: 0 };
      }
    } catch (e) {
      return { status: 'upcoming', diffMs: 0 };
    }
  };

  const [timeStatus, setTimeStatus] = useState(getMeetingTimeStatus());

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTimeStatus(getMeetingTimeStatus());
    }, 1000);
    return () => clearInterval(interval);
  }, [booking]);

  React.useEffect(() => {
    setMeetingNotes(booking.meetingNotes || '');
  }, [booking.meetingNotes]);

  const handleCopyLink = () => {
    if (booking.meetingUrl) {
      navigator.clipboard.writeText(booking.meetingUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadCalendarInvite = () => {
    const title = booking.title;
    const desc = booking.purpose || 'NALCO Meeting';
    const loc = booking.roomName + (booking.meetingUrl ? ` (Virtual: ${booking.meetingUrl})` : '');
    
    const dateStr = booking.date.replace(/-/g, '');
    const startStr = (booking.timeStart || '09:00').replace(/:/g, '') + '00';
    const endStr = (booking.timeEnd || '10:00').replace(/:/g, '') + '00';
    
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `SUMMARY:${title}`,
      `DESCRIPTION:${desc}`,
      `LOCATION:${loc}`,
      `DTSTART:${dateStr}T${startStr}`,
      `DTEND:${dateStr}T${endStr}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\n');
    
    const element = document.createElement("a");
    const file = new Blob([icsContent], {type: 'text/calendar'});
    element.href = URL.createObjectURL(file);
    element.download = `${booking.id}_invite.ics`;
    document.body.appendChild(element);
    element.click();
    element.remove();
  };

  const formatCountdown = (diffMs: number) => {
    const totalSecs = Math.floor(diffMs / 1000);
    if (totalSecs <= 0) return '00:00:00';
    const secs = totalSecs % 60;
    const mins = Math.floor(totalSecs / 60) % 60;
    const hours = Math.floor(totalSecs / 3600);
    
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Discussion state
  const [msgText, setMsgText] = useState('');
  const [msgSearch, setMsgSearch] = useState('');
  const [pollQuestion, setPollQuestion] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<Attachment[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const discussion = discussions[booking.id] || { 
    bookingId: booking.id, 
    messages: [], 
    polls: [], 
    agreements: {}, 
    require80Percent: false 
  };

  // Filter messages based on search query
  const filteredMessages = discussion.messages.filter(msg => 
    msg.text.toLowerCase().includes(msgSearch.toLowerCase()) || 
    msg.senderName.toLowerCase().includes(msgSearch.toLowerCase())
  );

  // Calculate agreement percentage
  const totalParticipants = booking.participants?.length || 5;
  const agreedUsers = Object.keys(discussion.agreements).filter(id => discussion.agreements[id]);
  const agreePercent = Math.round((agreedUsers.length / totalParticipants) * 100);

  // Check if current user agreed
  const userHasAgreed = user ? !!discussion.agreements[user.id] : false;

  // Handle mock file uploads
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const newAttachment: Attachment = {
        name: file.name,
        url: '#',
        size: `${Math.round(file.size / 1024)} KB`,
        type: file.type
      };
      setUploadedFiles(prev => [...prev, newAttachment]);
    }
  };

  // Send message
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgText.trim() && uploadedFiles.length === 0) return;
    sendMessage(booking.id, msgText, uploadedFiles.length > 0 ? uploadedFiles : undefined);
    setMsgText('');
    setUploadedFiles([]);
  };

  // Create poll
  const handleCreatePoll = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pollQuestion.trim()) return;
    createPoll(booking.id, pollQuestion.trim());
    setPollQuestion('');
  };

  // Export chat log as TXT/Mock PDF
  const handleExportChat = () => {
    const header = `NALCO MEETING ROOM SYSTEM\nDISCUSSION TRANSCRIPT\n\nBooking: ${booking.title}\nDate: ${booking.date}\nRoom: ${booking.roomName}\n\n`;
    const logs = discussion.messages.map(m => 
      `[${m.timestamp.slice(11, 16)}] ${m.senderName} (${m.senderId}): ${m.text}`
    ).join('\n');
    
    const element = document.createElement("a");
    const file = new Blob([header + logs], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${booking.id}_chat_export.txt`;
    document.body.appendChild(element);
    element.click();
    element.remove();
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'confirmed':
        return { color: 'text-emerald-700 bg-emerald-50 border-emerald-100', label: 'Confirmed' };
      case 'pending':
        return { color: 'text-yellow-700 bg-yellow-50 border-yellow-100', label: 'Pending Approval' };
      case 'cancelled':
      default:
        return { color: 'text-red-700 bg-red-50 border-red-100', label: 'Cancelled' };
    }
  };

  const statusConfig = getStatusConfig(booking.status);

  // Render QR Code grid helper
  const renderQRCode = (val: string) => {
    const grid = Array.from(
      { length: 9 },
      (_, r) => Array.from({ length: 9 }, (__, c) => (val.charCodeAt((r * 9 + c) % val.length) + r * 3 + c * 7) % 3 === 0)
    );

    return (
      <div className="inline-flex flex-col gap-0.5 p-3 bg-white border border-gray-150 rounded-xl shadow-inner">
        {grid.map((row, rIdx) => (
          <div key={rIdx} className="flex gap-0.5">
            {row.map((active, cIdx) => (
              <div
                key={cIdx}
                className={`w-3.5 h-3.5 rounded-sm ${active ? 'bg-gray-900' : 'bg-gray-100'}`}
              />
            ))}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-xl overflow-hidden border border-gray-100 animate-in fade-in zoom-in duration-200 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between p-6 border-b border-gray-100">
          <div>
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold mb-2 ${statusConfig.color}`}>
              <div className="w-1.5 h-1.5 rounded-full bg-current" />
              {statusConfig.label}
            </div>
            <h2 className="text-xl font-bold text-gray-900 leading-tight">{booking.title}</h2>
            <p className="text-gray-400 text-xs mt-1">Booking ID: {booking.id}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab Toggle Navigation */}
        <div className="flex border-b border-gray-100 bg-gray-50/50 p-1">
          <button
            onClick={() => setActiveTab('details')}
            className={`flex-1 py-2 text-center text-xs font-bold rounded-2xl transition-all uppercase tracking-wider ${
              activeTab === 'details' ? 'bg-white text-[#e11d48] shadow-sm' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Details
          </button>
          <button
            onClick={() => setActiveTab('discussion')}
            className={`flex-1 py-2 text-center text-xs font-bold rounded-2xl transition-all uppercase tracking-wider flex items-center justify-center gap-1.5 ${
              activeTab === 'discussion' ? 'bg-white text-[#e11d48] shadow-sm' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <MessageSquare size={13} />
            Discussion
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {activeTab === 'details' ? (
            <>
              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100/50">
                  <MapPin className="text-gray-400 mt-0.5" size={16} />
                  <div>
                    <p className="text-gray-400 text-3xs uppercase tracking-wider font-semibold" style={{ fontSize: '9px' }}>Room</p>
                    <p className="text-gray-900 text-sm font-semibold mt-0.5">{booking.roomName}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100/50">
                  <Calendar className="text-gray-400 mt-0.5" size={16} />
                  <div>
                    <p className="text-gray-400 text-3xs uppercase tracking-wider font-semibold" style={{ fontSize: '9px' }}>Date</p>
                    <p className="text-gray-900 text-sm font-semibold mt-0.5">{booking.date}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100/50">
                  <Clock className="text-gray-400 mt-0.5" size={16} />
                  <div>
                    <p className="text-gray-400 text-3xs uppercase tracking-wider font-semibold" style={{ fontSize: '9px' }}>Time</p>
                    <p className="text-gray-900 text-sm font-semibold mt-0.5">
                      {booking.timeStart || '09:00'} – {booking.timeEnd || '10:00'}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100/50">
                  <User className="text-gray-400 mt-0.5" size={16} />
                  <div>
                    <p className="text-gray-400 text-3xs uppercase tracking-wider font-semibold" style={{ fontSize: '9px' }}>Organizer</p>
                    <p className="text-gray-900 text-sm font-semibold mt-0.5">{booking.organizer}</p>
                  </div>
                </div>
              </div>

              {/* Attendance Mode Banner */}
              <div className="flex items-center justify-between p-3.5 bg-primary-50/50 rounded-2xl border border-blue-100/50">
                <div className="flex items-center gap-2">
                  <Video size={16} className="text-[#e11d48]" />
                  <span className="text-xs font-bold text-gray-800">Attendance Mode:</span>
                </div>
                <span className="px-2.5 py-1 bg-primary-600 text-white rounded-lg text-xs font-extrabold uppercase tracking-wider">
                  {booking.attendanceMode === 'hybrid' ? 'Hybrid / Virtual' : 'In-Person Only'}
                </span>
              </div>

              {/* Hybrid Virtual meeting integrations panel */}
              {booking.attendanceMode === 'hybrid' && (
                <div className="bg-gray-50 border border-gray-150 rounded-2xl p-5 space-y-4">
                  <div className="flex justify-between items-center border-b border-gray-200/60 pb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles size={16} className="text-yellow-500 animate-pulse" />
                      <h3 className="text-sm font-extrabold text-gray-850 uppercase tracking-wider">
                        {booking.virtualPlatform === 'zoom' ? 'Zoom Meeting' : booking.virtualPlatform === 'teams' ? 'MS Teams' : 'Google Meet'}
                      </h3>
                    </div>
                    <button
                      onClick={handleDownloadCalendarInvite}
                      className="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg text-3xs font-bold text-gray-600 shadow-sm transition-all uppercase tracking-wider"
                      style={{ fontSize: '9px' }}
                    >
                      <Calendar size={11} className="text-blue-500" />
                      <span>Calendar Invite</span>
                    </button>
                  </div>

                  {/* Upcoming Meeting view */}
                  {timeStatus.status === 'upcoming' && (
                    <div className="space-y-4">
                      <div className="p-4 bg-yellow-50/40 border border-yellow-100 rounded-xl text-center space-y-1.5">
                        <p className="text-2xs text-yellow-600 font-bold uppercase tracking-wider">Virtual Meeting Countdown</p>
                        <p className="text-2xl font-black font-mono text-yellow-700 tracking-wider">
                          {formatCountdown(timeStatus.diffMs)}
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          disabled
                          className="flex-1 h-10 bg-gray-200 text-gray-400 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-not-allowed"
                        >
                          <Video size={14} />
                          <span>Join Meeting</span>
                        </button>
                        <button
                          onClick={handleCopyLink}
                          className="px-3.5 h-10 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl text-gray-600 hover:text-gray-900 transition-colors flex items-center justify-center shadow-sm"
                        >
                          {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                        </button>
                      </div>

                      {booking.meetingUrl && (
                        <div className="space-y-1">
                          <label className="text-3xs uppercase text-gray-400 font-semibold tracking-wider" style={{ fontSize: '9px' }}>Meeting URL</label>
                          <div className="px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs font-mono text-gray-500 select-all truncate">
                            {booking.meetingUrl}
                          </div>
                        </div>
                      )}

                      <div className="flex flex-col items-center py-2.5 bg-white border border-gray-100 rounded-xl">
                        <p className="text-3xs font-extrabold text-gray-400 uppercase tracking-wider mb-2" style={{ fontSize: '8px' }}>Scan to Join on Mobile</p>
                        {renderQRCode(booking.meetingUrl || 'https://meet.google.com')}
                      </div>

                      <div className="border-t border-gray-200/50 pt-3.5 space-y-2">
                        <p className="text-3xs font-extrabold text-gray-400 uppercase tracking-wider" style={{ fontSize: '9px' }}>Integration Alerts</p>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="flex items-center gap-1.5 p-2 bg-white rounded-lg border border-gray-100 text-3xs font-bold text-gray-500" style={{ fontSize: '9.5px' }}>
                            <Check size={12} className="text-emerald-500" />
                            <span>Email Reminders</span>
                          </div>
                          <div className="flex items-center gap-1.5 p-2 bg-white rounded-lg border border-gray-100 text-3xs font-bold text-gray-500" style={{ fontSize: '9.5px' }}>
                            <Check size={12} className="text-emerald-500" />
                            <span>Slack Hooked</span>
                          </div>
                          <div className="flex items-center gap-1.5 p-2 bg-white rounded-lg border border-gray-100 text-3xs font-bold text-gray-500" style={{ fontSize: '9.5px' }}>
                            <Check size={12} className="text-emerald-500" />
                            <span>SMS Scheduled</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Active Meeting view */}
                  {timeStatus.status === 'active' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-100 rounded-xl">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                          <span className="text-xs font-bold text-emerald-800">Meeting is currently live</span>
                        </div>
                        <span className="text-3xs font-black bg-emerald-500 text-white px-2 py-0.5 rounded uppercase tracking-wider" style={{ fontSize: '9px' }}>Live</span>
                      </div>

                      <div className="flex gap-2">
                        <a
                          href={booking.meetingUrl || '#'}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 h-11 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow shadow-primary-100 transition-colors"
                        >
                          <Video size={15} />
                          <span>Join Meeting</span>
                          <ExternalLink size={12} />
                        </a>
                        <button
                          onClick={handleCopyLink}
                          className="px-3.5 h-11 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl text-gray-600 hover:text-gray-900 transition-colors flex items-center justify-center shadow-sm"
                        >
                          {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                        </button>
                      </div>

                      <div className="bg-white border border-gray-100 rounded-xl p-3.5 space-y-2.5">
                        <div className="flex justify-between items-center">
                          <span className="text-2xs font-extrabold uppercase text-gray-400 tracking-wider">Virtual Attendance</span>
                          <span className="text-2xs font-bold text-primary-600 bg-primary-50 px-2 py-0.5 rounded-lg">
                            {booking.virtualJoinedCount || 0} Joined Virtually
                          </span>
                        </div>
                        <div className="text-xs text-gray-600">
                          {booking.virtualAttendees && booking.virtualAttendees.length > 0 ? (
                            <p className="font-medium text-gray-800 leading-relaxed">
                              Attendees: {booking.virtualAttendees.join(', ')}
                            </p>
                          ) : (
                            <p className="text-gray-400 text-center py-1">No one has joined virtually yet.</p>
                          )}
                        </div>
                        {user && !booking.virtualAttendees?.includes(user.name) && (
                          <button
                            onClick={() => joinVirtually(booking.id)}
                            className="w-full py-1.5 border border-dashed border-primary-300 hover:bg-primary-50/40 text-primary-600 hover:text-primary-700 font-bold rounded-lg text-xs transition-colors mt-1"
                          >
                            + Join as Virtual Attendee
                          </button>
                        )}
                      </div>

                      <div className="flex flex-col items-center py-2.5 bg-white border border-gray-100 rounded-xl">
                        <p className="text-3xs font-extrabold text-gray-400 uppercase tracking-wider mb-2" style={{ fontSize: '8px' }}>Scan to Join on Mobile</p>
                        {renderQRCode(booking.meetingUrl || 'https://meet.google.com')}
                      </div>
                    </div>
                  )}

                  {/* Past Meeting view */}
                  {timeStatus.status === 'past' && (
                    <div className="space-y-4">
                      <div className="p-3 bg-gray-100/70 border border-gray-200/50 rounded-xl text-center">
                        <span className="text-2xs font-bold text-gray-500 uppercase tracking-wider">Virtual Meeting Ended</span>
                      </div>

                      {/* Mock meeting recording player */}
                      <div className="bg-white border border-gray-100 rounded-xl p-3.5 space-y-3 shadow-inner">
                        <div className="flex justify-between items-center">
                          <span className="text-2xs font-extrabold uppercase text-gray-400 tracking-wider flex items-center gap-1">
                            <Video size={12} className="text-red-500" />
                            <span>Meeting Recording</span>
                          </span>
                          <span className="px-2 py-0.5 bg-red-50 text-red-600 text-3xs font-extrabold uppercase rounded-lg tracking-wider" style={{ fontSize: '8px' }}>Cloud Rec</span>
                        </div>

                        {playbackActive ? (
                          <div className="bg-black rounded-lg aspect-video flex flex-col items-center justify-center text-white p-4 relative overflow-hidden animate-in fade-in duration-200">
                            <div className="absolute top-2 left-2 flex items-center gap-1.5 text-2xs text-white/70">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                              <span>Q3_Strategy_Review_Rec.mp4</span>
                            </div>
                            <button
                              onClick={() => setPlaybackActive(false)}
                              className="absolute top-2 right-2 text-white/70 hover:text-white text-xs font-bold"
                            >
                              [Close]
                            </button>
                            <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center animate-spin mb-2">
                              <Play size={16} fill="white" className="ml-0.5" />
                            </div>
                            <span className="text-3xs font-mono text-white/60">Simulating playback... 0:12 / 1:45:00</span>
                          </div>
                        ) : (
                          <button
                            onClick={() => setPlaybackActive(true)}
                            className="w-full h-11 bg-gray-900 hover:bg-black text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-gray-200"
                          >
                            <Play size={14} fill="currentColor" />
                            <span>Play Cloud Recording</span>
                          </button>
                        )}
                      </div>

                      {/* Attendance duration list report */}
                      <div className="bg-white border border-gray-100 rounded-xl p-3.5 space-y-2.5">
                        <span className="text-2xs font-extrabold uppercase text-gray-400 tracking-wider block">Virtual Attendance Report</span>
                        <div className="divide-y divide-gray-100 max-h-[140px] overflow-y-auto pr-1">
                          {(booking.attendanceReport && booking.attendanceReport.length > 0) ? (
                            booking.attendanceReport.map((rep, idx) => (
                              <div key={idx} className="flex justify-between items-center py-2 text-xs">
                                <span className="font-semibold text-gray-700">{rep.name}</span>
                                <div className="flex items-center gap-2">
                                  <span className="text-gray-400" style={{ fontSize: '10px' }}>{rep.duration}</span>
                                  <span className={`px-1.5 py-0.5 rounded text-3xs font-extrabold uppercase tracking-wider ${
                                    rep.joinedAs === 'virtual' ? 'bg-primary-50 text-primary-600' : 'bg-green-50 text-green-600'
                                  }`} style={{ fontSize: '8px' }}>
                                    {rep.joinedAs}
                                  </span>
                                </div>
                              </div>
                            ))
                          ) : (
                            <div className="text-center py-3 text-gray-400 text-xs">
                              No attendance data registered for this meeting.
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Meeting Notes Editor */}
                      <div className="bg-white border border-gray-100 rounded-xl p-3.5 space-y-2">
                        <span className="text-2xs font-extrabold uppercase text-gray-400 tracking-wider block">Meeting Notes</span>
                        <textarea
                          placeholder="Type summary notes or action items here..."
                          value={meetingNotes}
                          onChange={(e) => setMeetingNotes(e.target.value)}
                          className="w-full min-h-[90px] border border-gray-200 rounded-xl p-2.5 text-xs text-gray-700 placeholder-gray-400 focus:outline-none focus:border-primary-500 resize-none font-medium leading-relaxed bg-white"
                        />
                        <button
                          onClick={() => {
                            updateMeetingNotes(booking.id, meetingNotes);
                            alert("Meeting notes successfully saved!");
                          }}
                          className="w-full h-8 bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1 shadow shadow-primary-100"
                        >
                          <Notebook size={12} />
                          <span>Save Meeting Notes</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Details Section */}
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-1.5 mb-1.5 text-gray-500">
                    <FileText size={14} />
                    <span className="text-xs font-semibold uppercase tracking-wider" style={{ fontSize: '10px' }}>Objective</span>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed bg-gray-50/50 border border-gray-100 rounded-xl p-3">
                    {booking.purpose || 'Collaborative sync to align project goals, review sprint progress, and assign critical milestones.'}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 mb-2 text-gray-500">
                    <Users size={14} />
                    <span className="text-xs font-semibold uppercase tracking-wider" style={{ fontSize: '10px' }}>Participants ({totalParticipants})</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(booking.participants || ['Rajesh Kumar', 'Priya Singh', 'Amit Patel']).map((p, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-primary-50/60 text-primary-700 rounded-lg text-xs font-medium border border-blue-100/30">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* QR Code Segment */}
              {booking.status !== 'cancelled' && (
                <div className="flex flex-col items-center py-4 border-t border-gray-100">
                  <p className="text-gray-400 text-xs mb-3">Scan at room tablet to check-in</p>
                  {renderQRCode(booking.id)}
                  <p className="text-gray-300 text-xs font-mono mt-2 tracking-widest">{booking.id}</p>
                </div>
              )}
            </>
          ) : (
            <div className="space-y-5 flex flex-col h-full max-h-[58vh]">
              {/* 1. Agreement / Consent Tracker */}
              <div className="bg-gray-50 border border-gray-150 p-4 rounded-2xl flex flex-col gap-2.5">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="text-gray-900 text-xs font-extrabold uppercase tracking-wider">Consensus Status</h4>
                    <p className="text-gray-400 text-xs">{agreedUsers.length} of {totalParticipants} agreed ({agreePercent}%)</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => user && toggleAgreement(booking.id, user.id, true)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                        userHasAgreed 
                          ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm shadow-emerald-100' 
                          : 'bg-white text-gray-500 hover:text-gray-800'
                      }`}
                    >
                      Agree
                    </button>
                    <button
                      onClick={() => user && toggleAgreement(booking.id, user.id, false)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                        (user && discussion.agreements[user.id] === false)
                          ? 'bg-red-500 text-white border-red-500 shadow-sm shadow-red-100' 
                          : 'bg-white text-gray-500 hover:text-gray-800'
                      }`}
                    >
                      Disagree
                    </button>
                  </div>
                </div>
                
                {/* Progress bar */}
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all ${agreePercent >= 80 ? 'bg-emerald-500' : 'bg-[#e11d48]'}`}
                    style={{ width: `${agreePercent}%` }}
                  />
                </div>

                {/* Require 80% checkbox */}
                {user?.name === booking.organizer && (
                  <label className="flex items-center gap-2 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={discussion.require80Percent}
                      onChange={(e) => toggleRequire80Percent(booking.id, e.target.checked)}
                      className="rounded border-gray-300 text-[#e11d48] focus:ring-[#e11d48]"
                    />
                    <span className="text-gray-600 text-xs font-semibold">Require 80% consensus before start</span>
                  </label>
                )}
              </div>

              {/* 2. Polls Panel */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-gray-700 text-xs font-bold uppercase tracking-wider">Quick Polls</h4>
                </div>
                {discussion.polls.map((poll) => {
                  const yesVotes = poll.votes.yes.length;
                  const noVotes = poll.votes.no.length;
                  const totalVotes = yesVotes + noVotes;

                  return (
                    <div key={poll.id} className="bg-white border rounded-xl p-3 space-y-2 shadow-sm">
                      <p className="text-gray-900 font-bold text-xs">{poll.question}</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => castVote(booking.id, poll.id, 'yes')}
                          className="flex-1 py-1 px-2 border rounded-lg bg-gray-50/50 hover:bg-primary-50 hover:border-primary-500 text-2xs font-semibold text-gray-700 flex items-center justify-between"
                        >
                          <span>Yes</span>
                          <span className="font-bold text-primary-700">{yesVotes}</span>
                        </button>
                        <button
                          onClick={() => castVote(booking.id, poll.id, 'no')}
                          className="flex-1 py-1 px-2 border rounded-lg bg-gray-50/50 hover:bg-red-50 hover:border-red-500 text-2xs font-semibold text-gray-700 flex items-center justify-between"
                        >
                          <span>No</span>
                          <span className="font-bold text-red-600">{noVotes}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}

                {/* Create Poll inline form */}
                <form onSubmit={handleCreatePoll} className="flex gap-2 mt-1">
                  <input
                    type="text"
                    placeholder="Ask yes/no question..."
                    value={pollQuestion}
                    onChange={(e) => setPollQuestion(e.target.value)}
                    className="flex-1 h-8 px-3 border border-gray-200 rounded-xl text-xs focus:outline-none"
                  />
                  <button type="submit" className="h-8 px-3 bg-[#e11d48] text-white rounded-xl text-xs font-semibold hover:bg-primary-700">
                    Add Poll
                  </button>
                </form>
              </div>

              {/* 3. Messages List with search filter */}
              <div className="flex-1 flex flex-col min-h-0 space-y-3">
                <div className="flex items-center justify-between border-b pb-2">
                  <div className="relative max-w-[200px]">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={12} />
                    <input
                      type="text"
                      placeholder="Search chat..."
                      value={msgSearch}
                      onChange={(e) => setMsgSearch(e.target.value)}
                      className="h-7 w-full pl-7 pr-3 border border-gray-200 rounded-lg text-2xs focus:outline-none"
                    />
                  </div>
                  <button
                    onClick={handleExportChat}
                    className="text-[#e11d48] text-xs hover:underline font-bold"
                  >
                    Export Chat Log
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                  {filteredMessages.length === 0 ? (
                    <p className="text-gray-400 text-xs text-center py-6">No discussion matches found.</p>
                  ) : (
                    filteredMessages.map((msg) => {
                      const isMe = user ? msg.senderId === user.id : false;
                      const reactionsList = Object.keys(msg.reactions);

                      return (
                        <div key={msg.id} className={`flex items-start gap-2.5 ${isMe ? 'flex-row-reverse' : ''}`}>
                          {/* Avatar */}
                          <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center font-bold text-xs text-[#e11d48] flex-shrink-0">
                            {msg.avatar}
                          </div>
                          {/* Message box */}
                          <div className="max-w-[75%] space-y-1">
                            <div className={`flex items-center gap-1.5 text-3xs text-gray-400 ${isMe ? 'justify-end' : ''}`}>
                              <span className="font-bold text-gray-700">{msg.senderName}</span>
                              <span>{new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                            </div>
                            <div className={`p-3 rounded-2xl border ${
                              isMe ? 'bg-[#e11d48] text-white border-[#e11d48]' : 'bg-gray-50 text-gray-800 border-gray-150'
                            }`}>
                              <p className="text-xs whitespace-pre-line leading-relaxed">
                                {msg.text.split(' ').map((word, idx) => {
                                  if (word.startsWith('@')) {
                                    return <span key={idx} className="font-bold underline text-blue-200 mr-1">{word}</span>;
                                  }
                                  return word + ' ';
                                })}
                              </p>
                              
                              {/* Attachments rendering */}
                              {msg.attachments && msg.attachments.length > 0 && (
                                <div className="mt-2 space-y-1.5">
                                  {msg.attachments.map((file, fIdx) => (
                                    <div key={fIdx} className="p-2 bg-black/5 rounded-xl flex items-center justify-between text-3xs">
                                      <span className="truncate max-w-[120px] font-medium">{file.name}</span>
                                      <a href="#" className="underline font-bold" onClick={(ev) => ev.preventDefault()}>
                                        Download ({file.size})
                                      </a>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Reactions display */}
                            <div className={`flex flex-wrap gap-1 mt-1 ${isMe ? 'justify-end' : ''}`}>
                              {reactionsList.map((emoji) => (
                                <button
                                  key={emoji}
                                  onClick={() => addReaction(booking.id, msg.id, emoji)}
                                  className="px-2 py-0.5 rounded-full border bg-white text-2xs hover:bg-gray-50 flex items-center gap-1 shadow-sm"
                                  title={msg.reactions[emoji].join(', ')}
                                >
                                  <span>{emoji}</span>
                                  <span className="font-bold text-gray-500 text-3xs">{msg.reactions[emoji].length}</span>
                                </button>
                              ))}
                              
                              {/* Add reaction trigger */}
                              <button
                                onClick={() => addReaction(booking.id, msg.id, '👍')}
                                className="w-5 h-5 rounded-full border bg-white flex items-center justify-center text-3xs text-gray-400 hover:bg-gray-50"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Input box */}
                <form onSubmit={handleSendMessage} className="space-y-2 pt-2 border-t">
                  {uploadedFiles.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 p-2 bg-primary-50/50 rounded-xl">
                      {uploadedFiles.map((file, idx) => (
                        <div key={idx} className="px-2.5 py-1 bg-white border border-blue-200 rounded-lg text-3xs flex items-center gap-1.5 text-primary-700">
                          <span className="truncate max-w-[100px]">{file.name}</span>
                          <button type="button" onClick={() => setUploadedFiles(prev => prev.filter((_, i) => i !== idx))} className="font-bold text-red-500">×</button>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-10 h-10 border border-gray-200 rounded-xl hover:bg-gray-50 flex items-center justify-center text-gray-400 flex-shrink-0"
                    >
                      <Paperclip size={16} />
                    </button>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <input
                      type="text"
                      placeholder="Type message (@Name to mention)..."
                      value={msgText}
                      onChange={(e) => setMsgText(e.target.value)}
                      className="flex-1 h-10 px-4 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-[#e11d48]"
                    />
                    <button
                      type="submit"
                      className="w-10 h-10 bg-[#e11d48] hover:bg-primary-700 text-white rounded-xl flex items-center justify-center flex-shrink-0 shadow shadow-primary-100"
                    >
                      <Send size={15} />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        {booking.status !== 'cancelled' && (
          <div className="flex gap-3 p-6 pt-0 border-t border-gray-50 mt-4">
            <button
              onClick={onClose}
              className="flex-1 h-11 border border-gray-200 text-gray-600 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => {
                cancelBooking(booking.id);
                onClose();
              }}
              className="flex-1 h-11 bg-red-500 hover:bg-red-600 text-white rounded-xl text-sm font-semibold transition-colors"
            >
              Cancel Booking
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
