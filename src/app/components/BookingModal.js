import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { MapPin, Calendar, Clock, User, FileText, Users, X, MessageSquare, Send, Paperclip, Search, Video, Copy, ExternalLink, Check, Notebook, Play, Sparkles } from 'lucide-react';
export function BookingModal({ booking, onClose }) {
    const { cancelBooking, user, discussions, sendMessage, addReaction, createPoll, castVote, toggleAgreement, toggleRequire80Percent, joinVirtually, updateMeetingNotes } = useApp();
    const [activeTab, setActiveTab] = useState('details');
    const [meetingNotes, setMeetingNotes] = useState(booking.meetingNotes || '');
    const [copied, setCopied] = useState(false);
    const [playbackActive, setPlaybackActive] = useState(false);
    const getMeetingTimeStatus = () => {
        try {
            const now = new Date();
            const dateParts = booking.date.split('-');
            const startParts = (booking.timeStart || '09:00').split(':');
            const endParts = (booking.timeEnd || '10:00').split(':');
            const startTime = new Date(parseInt(dateParts[0]), parseInt(dateParts[1]) - 1, parseInt(dateParts[2]), parseInt(startParts[0]), parseInt(startParts[1]));
            const endTime = new Date(parseInt(dateParts[0]), parseInt(dateParts[1]) - 1, parseInt(dateParts[2]), parseInt(endParts[0]), parseInt(endParts[1]));
            if (now.getTime() < startTime.getTime()) {
                const diffMs = startTime.getTime() - now.getTime();
                return { status: 'upcoming', diffMs };
            }
            else if (now.getTime() >= startTime.getTime() && now.getTime() <= endTime.getTime()) {
                return { status: 'active', diffMs: 0 };
            }
            else {
                return { status: 'past', diffMs: 0 };
            }
        }
        catch (e) {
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
        const file = new Blob([icsContent], { type: 'text/calendar' });
        element.href = URL.createObjectURL(file);
        element.download = `${booking.id}_invite.ics`;
        document.body.appendChild(element);
        element.click();
        element.remove();
    };
    const formatCountdown = (diffMs) => {
        const totalSecs = Math.floor(diffMs / 1000);
        if (totalSecs <= 0)
            return '00:00:00';
        const secs = totalSecs % 60;
        const mins = Math.floor(totalSecs / 60) % 60;
        const hours = Math.floor(totalSecs / 3600);
        return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };
    // Discussion state
    const [msgText, setMsgText] = useState('');
    const [msgSearch, setMsgSearch] = useState('');
    const [pollQuestion, setPollQuestion] = useState('');
    const [uploadedFiles, setUploadedFiles] = useState([]);
    const fileInputRef = useRef(null);
    const discussion = discussions[booking.id] || {
        bookingId: booking.id,
        messages: [],
        polls: [],
        agreements: {},
        require80Percent: false
    };
    // Filter messages based on search query
    const filteredMessages = discussion.messages.filter(msg => msg.text.toLowerCase().includes(msgSearch.toLowerCase()) ||
        msg.senderName.toLowerCase().includes(msgSearch.toLowerCase()));
    // Calculate agreement percentage
    const totalParticipants = booking.participants?.length || 5;
    const agreedUsers = Object.keys(discussion.agreements).filter(id => discussion.agreements[id]);
    const agreePercent = Math.round((agreedUsers.length / totalParticipants) * 100);
    // Check if current user agreed
    const userHasAgreed = user ? !!discussion.agreements[user.id] : false;
    // Handle mock file uploads
    const handleFileUpload = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const newAttachment = {
                name: file.name,
                url: '#',
                size: `${Math.round(file.size / 1024)} KB`,
                type: file.type
            };
            setUploadedFiles(prev => [...prev, newAttachment]);
        }
    };
    // Send message
    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!msgText.trim() && uploadedFiles.length === 0)
            return;
        sendMessage(booking.id, msgText, uploadedFiles.length > 0 ? uploadedFiles : undefined);
        setMsgText('');
        setUploadedFiles([]);
    };
    // Create poll
    const handleCreatePoll = (e) => {
        e.preventDefault();
        if (!pollQuestion.trim())
            return;
        createPoll(booking.id, pollQuestion.trim());
        setPollQuestion('');
    };
    // Export chat log as TXT/Mock PDF
    const handleExportChat = () => {
        const header = `NALCO MEETING ROOM SYSTEM\nDISCUSSION TRANSCRIPT\n\nBooking: ${booking.title}\nDate: ${booking.date}\nRoom: ${booking.roomName}\n\n`;
        const logs = discussion.messages.map(m => `[${m.timestamp.slice(11, 16)}] ${m.senderName} (${m.senderId}): ${m.text}`).join('\n');
        const element = document.createElement("a");
        const file = new Blob([header + logs], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `${booking.id}_chat_export.txt`;
        document.body.appendChild(element);
        element.click();
        element.remove();
    };
    const getStatusConfig = (status) => {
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
    const renderQRCode = (val) => {
        const grid = Array.from({ length: 9 }, (_, r) => Array.from({ length: 9 }, (__, c) => (val.charCodeAt((r * 9 + c) % val.length) + r * 3 + c * 7) % 3 === 0));
        return (_jsx("div", { className: "inline-flex flex-col gap-0.5 p-3 bg-white border border-gray-150 rounded-xl shadow-inner", children: grid.map((row, rIdx) => (_jsx("div", { className: "flex gap-0.5", children: row.map((active, cIdx) => (_jsx("div", { className: `w-3.5 h-3.5 rounded-sm ${active ? 'bg-gray-900' : 'bg-gray-100'}` }, cIdx))) }, rIdx))) }));
    };
    return (_jsx("div", { className: "fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4", onClick: onClose, children: _jsxs("div", { className: "bg-white rounded-3xl shadow-2xl w-full max-w-xl overflow-hidden border border-gray-100 animate-in fade-in zoom-in duration-200 flex flex-col max-h-[90vh]", onClick: (e) => e.stopPropagation(), children: [_jsxs("div", { className: "flex items-start justify-between p-6 border-b border-gray-100", children: [_jsxs("div", { children: [_jsxs("div", { className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold mb-2 ${statusConfig.color}`, children: [_jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-current" }), statusConfig.label] }), _jsx("h2", { className: "text-xl font-bold text-gray-900 leading-tight", children: booking.title }), _jsxs("p", { className: "text-gray-400 text-xs mt-1", children: ["Booking ID: ", booking.id] })] }), _jsx("button", { onClick: onClose, className: "w-8 h-8 rounded-xl hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors", children: _jsx(X, { size: 18 }) })] }), _jsxs("div", { className: "flex border-b border-gray-100 bg-gray-50/50 p-1", children: [_jsx("button", { onClick: () => setActiveTab('details'), className: `flex-1 py-2 text-center text-xs font-bold rounded-2xl transition-all uppercase tracking-wider ${activeTab === 'details' ? 'bg-white text-[#e11d48] shadow-sm' : 'text-gray-500 hover:text-gray-800'}`, children: "Details" }), _jsxs("button", { onClick: () => setActiveTab('discussion'), className: `flex-1 py-2 text-center text-xs font-bold rounded-2xl transition-all uppercase tracking-wider flex items-center justify-center gap-1.5 ${activeTab === 'discussion' ? 'bg-white text-[#e11d48] shadow-sm' : 'text-gray-500 hover:text-gray-800'}`, children: [_jsx(MessageSquare, { size: 13 }), "Discussion"] })] }), _jsx("div", { className: "p-6 overflow-y-auto flex-1 space-y-5", children: activeTab === 'details' ? (_jsxs(_Fragment, { children: [_jsxs("div", { className: "grid grid-cols-2 gap-3", children: [_jsxs("div", { className: "flex items-start gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100/50", children: [_jsx(MapPin, { className: "text-gray-400 mt-0.5", size: 16 }), _jsxs("div", { children: [_jsx("p", { className: "text-gray-400 text-3xs uppercase tracking-wider font-semibold", style: { fontSize: '9px' }, children: "Room" }), _jsx("p", { className: "text-gray-900 text-sm font-semibold mt-0.5", children: booking.roomName })] })] }), _jsxs("div", { className: "flex items-start gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100/50", children: [_jsx(Calendar, { className: "text-gray-400 mt-0.5", size: 16 }), _jsxs("div", { children: [_jsx("p", { className: "text-gray-400 text-3xs uppercase tracking-wider font-semibold", style: { fontSize: '9px' }, children: "Date" }), _jsx("p", { className: "text-gray-900 text-sm font-semibold mt-0.5", children: booking.date })] })] }), _jsxs("div", { className: "flex items-start gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100/50", children: [_jsx(Clock, { className: "text-gray-400 mt-0.5", size: 16 }), _jsxs("div", { children: [_jsx("p", { className: "text-gray-400 text-3xs uppercase tracking-wider font-semibold", style: { fontSize: '9px' }, children: "Time" }), _jsxs("p", { className: "text-gray-900 text-sm font-semibold mt-0.5", children: [booking.timeStart || '09:00', " \u2013 ", booking.timeEnd || '10:00'] })] })] }), _jsxs("div", { className: "flex items-start gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100/50", children: [_jsx(User, { className: "text-gray-400 mt-0.5", size: 16 }), _jsxs("div", { children: [_jsx("p", { className: "text-gray-400 text-3xs uppercase tracking-wider font-semibold", style: { fontSize: '9px' }, children: "Organizer" }), _jsx("p", { className: "text-gray-900 text-sm font-semibold mt-0.5", children: booking.organizer })] })] })] }), _jsxs("div", { className: "flex items-center justify-between p-3.5 bg-primary-50/50 rounded-2xl border border-blue-100/50", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Video, { size: 16, className: "text-[#e11d48]" }), _jsx("span", { className: "text-xs font-bold text-gray-800", children: "Attendance Mode:" })] }), _jsx("span", { className: "px-2.5 py-1 bg-primary-600 text-white rounded-lg text-xs font-extrabold uppercase tracking-wider", children: booking.attendanceMode === 'hybrid' ? 'Hybrid / Virtual' : 'In-Person Only' })] }), booking.attendanceMode === 'hybrid' && (_jsxs("div", { className: "bg-gray-50 border border-gray-150 rounded-2xl p-5 space-y-4", children: [_jsxs("div", { className: "flex justify-between items-center border-b border-gray-200/60 pb-3", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Sparkles, { size: 16, className: "text-yellow-500 animate-pulse" }), _jsx("h3", { className: "text-sm font-extrabold text-gray-850 uppercase tracking-wider", children: booking.virtualPlatform === 'zoom' ? 'Zoom Meeting' : booking.virtualPlatform === 'teams' ? 'MS Teams' : 'Google Meet' })] }), _jsxs("button", { onClick: handleDownloadCalendarInvite, className: "flex items-center gap-1.5 px-2.5 py-1 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg text-3xs font-bold text-gray-600 shadow-sm transition-all uppercase tracking-wider", style: { fontSize: '9px' }, children: [_jsx(Calendar, { size: 11, className: "text-blue-500" }), _jsx("span", { children: "Calendar Invite" })] })] }), timeStatus.status === 'upcoming' && (_jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "p-4 bg-yellow-50/40 border border-yellow-100 rounded-xl text-center space-y-1.5", children: [_jsx("p", { className: "text-2xs text-yellow-600 font-bold uppercase tracking-wider", children: "Virtual Meeting Countdown" }), _jsx("p", { className: "text-2xl font-black font-mono text-yellow-700 tracking-wider", children: formatCountdown(timeStatus.diffMs) })] }), _jsxs("div", { className: "flex gap-2", children: [_jsxs("button", { disabled: true, className: "flex-1 h-10 bg-gray-200 text-gray-400 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-not-allowed", children: [_jsx(Video, { size: 14 }), _jsx("span", { children: "Join Meeting" })] }), _jsx("button", { onClick: handleCopyLink, className: "px-3.5 h-10 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl text-gray-600 hover:text-gray-900 transition-colors flex items-center justify-center shadow-sm", children: copied ? _jsx(Check, { size: 14, className: "text-emerald-500" }) : _jsx(Copy, { size: 14 }) })] }), booking.meetingUrl && (_jsxs("div", { className: "space-y-1", children: [_jsx("label", { className: "text-3xs uppercase text-gray-400 font-semibold tracking-wider", style: { fontSize: '9px' }, children: "Meeting URL" }), _jsx("div", { className: "px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs font-mono text-gray-500 select-all truncate", children: booking.meetingUrl })] })), _jsxs("div", { className: "flex flex-col items-center py-2.5 bg-white border border-gray-100 rounded-xl", children: [_jsx("p", { className: "text-3xs font-extrabold text-gray-400 uppercase tracking-wider mb-2", style: { fontSize: '8px' }, children: "Scan to Join on Mobile" }), renderQRCode(booking.meetingUrl || 'https://meet.google.com')] }), _jsxs("div", { className: "border-t border-gray-200/50 pt-3.5 space-y-2", children: [_jsx("p", { className: "text-3xs font-extrabold text-gray-400 uppercase tracking-wider", style: { fontSize: '9px' }, children: "Integration Alerts" }), _jsxs("div", { className: "grid grid-cols-3 gap-2", children: [_jsxs("div", { className: "flex items-center gap-1.5 p-2 bg-white rounded-lg border border-gray-100 text-3xs font-bold text-gray-500", style: { fontSize: '9.5px' }, children: [_jsx(Check, { size: 12, className: "text-emerald-500" }), _jsx("span", { children: "Email Reminders" })] }), _jsxs("div", { className: "flex items-center gap-1.5 p-2 bg-white rounded-lg border border-gray-100 text-3xs font-bold text-gray-500", style: { fontSize: '9.5px' }, children: [_jsx(Check, { size: 12, className: "text-emerald-500" }), _jsx("span", { children: "Slack Hooked" })] }), _jsxs("div", { className: "flex items-center gap-1.5 p-2 bg-white rounded-lg border border-gray-100 text-3xs font-bold text-gray-500", style: { fontSize: '9.5px' }, children: [_jsx(Check, { size: 12, className: "text-emerald-500" }), _jsx("span", { children: "SMS Scheduled" })] })] })] })] })), timeStatus.status === 'active' && (_jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex items-center justify-between p-3 bg-emerald-50 border border-emerald-100 rounded-xl", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" }), _jsx("span", { className: "text-xs font-bold text-emerald-800", children: "Meeting is currently live" })] }), _jsx("span", { className: "text-3xs font-black bg-emerald-500 text-white px-2 py-0.5 rounded uppercase tracking-wider", style: { fontSize: '9px' }, children: "Live" })] }), _jsxs("div", { className: "flex gap-2", children: [_jsxs("a", { href: booking.meetingUrl || '#', target: "_blank", rel: "noreferrer", className: "flex-1 h-11 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow shadow-primary-100 transition-colors", children: [_jsx(Video, { size: 15 }), _jsx("span", { children: "Join Meeting" }), _jsx(ExternalLink, { size: 12 })] }), _jsx("button", { onClick: handleCopyLink, className: "px-3.5 h-11 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl text-gray-600 hover:text-gray-900 transition-colors flex items-center justify-center shadow-sm", children: copied ? _jsx(Check, { size: 14, className: "text-emerald-500" }) : _jsx(Copy, { size: 14 }) })] }), _jsxs("div", { className: "bg-white border border-gray-100 rounded-xl p-3.5 space-y-2.5", children: [_jsxs("div", { className: "flex justify-between items-center", children: [_jsx("span", { className: "text-2xs font-extrabold uppercase text-gray-400 tracking-wider", children: "Virtual Attendance" }), _jsxs("span", { className: "text-2xs font-bold text-primary-600 bg-primary-50 px-2 py-0.5 rounded-lg", children: [booking.virtualJoinedCount || 0, " Joined Virtually"] })] }), _jsx("div", { className: "text-xs text-gray-600", children: booking.virtualAttendees && booking.virtualAttendees.length > 0 ? (_jsxs("p", { className: "font-medium text-gray-800 leading-relaxed", children: ["Attendees: ", booking.virtualAttendees.join(', ')] })) : (_jsx("p", { className: "text-gray-400 text-center py-1", children: "No one has joined virtually yet." })) }), user && !booking.virtualAttendees?.includes(user.name) && (_jsx("button", { onClick: () => joinVirtually(booking.id), className: "w-full py-1.5 border border-dashed border-primary-300 hover:bg-primary-50/40 text-primary-600 hover:text-primary-700 font-bold rounded-lg text-xs transition-colors mt-1", children: "+ Join as Virtual Attendee" }))] }), _jsxs("div", { className: "flex flex-col items-center py-2.5 bg-white border border-gray-100 rounded-xl", children: [_jsx("p", { className: "text-3xs font-extrabold text-gray-400 uppercase tracking-wider mb-2", style: { fontSize: '8px' }, children: "Scan to Join on Mobile" }), renderQRCode(booking.meetingUrl || 'https://meet.google.com')] })] })), timeStatus.status === 'past' && (_jsxs("div", { className: "space-y-4", children: [_jsx("div", { className: "p-3 bg-gray-100/70 border border-gray-200/50 rounded-xl text-center", children: _jsx("span", { className: "text-2xs font-bold text-gray-500 uppercase tracking-wider", children: "Virtual Meeting Ended" }) }), _jsxs("div", { className: "bg-white border border-gray-100 rounded-xl p-3.5 space-y-3 shadow-inner", children: [_jsxs("div", { className: "flex justify-between items-center", children: [_jsxs("span", { className: "text-2xs font-extrabold uppercase text-gray-400 tracking-wider flex items-center gap-1", children: [_jsx(Video, { size: 12, className: "text-red-500" }), _jsx("span", { children: "Meeting Recording" })] }), _jsx("span", { className: "px-2 py-0.5 bg-red-50 text-red-600 text-3xs font-extrabold uppercase rounded-lg tracking-wider", style: { fontSize: '8px' }, children: "Cloud Rec" })] }), playbackActive ? (_jsxs("div", { className: "bg-black rounded-lg aspect-video flex flex-col items-center justify-center text-white p-4 relative overflow-hidden animate-in fade-in duration-200", children: [_jsxs("div", { className: "absolute top-2 left-2 flex items-center gap-1.5 text-2xs text-white/70", children: [_jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" }), _jsx("span", { children: "Q3_Strategy_Review_Rec.mp4" })] }), _jsx("button", { onClick: () => setPlaybackActive(false), className: "absolute top-2 right-2 text-white/70 hover:text-white text-xs font-bold", children: "[Close]" }), _jsx("div", { className: "w-10 h-10 rounded-full border-2 border-white flex items-center justify-center animate-spin mb-2", children: _jsx(Play, { size: 16, fill: "white", className: "ml-0.5" }) }), _jsx("span", { className: "text-3xs font-mono text-white/60", children: "Simulating playback... 0:12 / 1:45:00" })] })) : (_jsxs("button", { onClick: () => setPlaybackActive(true), className: "w-full h-11 bg-gray-900 hover:bg-black text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-gray-200", children: [_jsx(Play, { size: 14, fill: "currentColor" }), _jsx("span", { children: "Play Cloud Recording" })] }))] }), _jsxs("div", { className: "bg-white border border-gray-100 rounded-xl p-3.5 space-y-2.5", children: [_jsx("span", { className: "text-2xs font-extrabold uppercase text-gray-400 tracking-wider block", children: "Virtual Attendance Report" }), _jsx("div", { className: "divide-y divide-gray-100 max-h-[140px] overflow-y-auto pr-1", children: (booking.attendanceReport && booking.attendanceReport.length > 0) ? (booking.attendanceReport.map((rep, idx) => (_jsxs("div", { className: "flex justify-between items-center py-2 text-xs", children: [_jsx("span", { className: "font-semibold text-gray-700", children: rep.name }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx("span", { className: "text-gray-400", style: { fontSize: '10px' }, children: rep.duration }), _jsx("span", { className: `px-1.5 py-0.5 rounded text-3xs font-extrabold uppercase tracking-wider ${rep.joinedAs === 'virtual' ? 'bg-primary-50 text-primary-600' : 'bg-green-50 text-green-600'}`, style: { fontSize: '8px' }, children: rep.joinedAs })] })] }, idx)))) : (_jsx("div", { className: "text-center py-3 text-gray-400 text-xs", children: "No attendance data registered for this meeting." })) })] }), _jsxs("div", { className: "bg-white border border-gray-100 rounded-xl p-3.5 space-y-2", children: [_jsx("span", { className: "text-2xs font-extrabold uppercase text-gray-400 tracking-wider block", children: "Meeting Notes" }), _jsx("textarea", { placeholder: "Type summary notes or action items here...", value: meetingNotes, onChange: (e) => setMeetingNotes(e.target.value), className: "w-full min-h-[90px] border border-gray-200 rounded-xl p-2.5 text-xs text-gray-700 placeholder-gray-400 focus:outline-none focus:border-primary-500 resize-none font-medium leading-relaxed bg-white" }), _jsxs("button", { onClick: () => {
                                                            updateMeetingNotes(booking.id, meetingNotes);
                                                            alert("Meeting notes successfully saved!");
                                                        }, className: "w-full h-8 bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1 shadow shadow-primary-100", children: [_jsx(Notebook, { size: 12 }), _jsx("span", { children: "Save Meeting Notes" })] })] })] }))] })), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { children: [_jsxs("div", { className: "flex items-center gap-1.5 mb-1.5 text-gray-500", children: [_jsx(FileText, { size: 14 }), _jsx("span", { className: "text-xs font-semibold uppercase tracking-wider", style: { fontSize: '10px' }, children: "Objective" })] }), _jsx("p", { className: "text-gray-700 text-sm leading-relaxed bg-gray-50/50 border border-gray-100 rounded-xl p-3", children: booking.purpose || 'Collaborative sync to align project goals, review sprint progress, and assign critical milestones.' })] }), _jsxs("div", { children: [_jsxs("div", { className: "flex items-center gap-1.5 mb-2 text-gray-500", children: [_jsx(Users, { size: 14 }), _jsxs("span", { className: "text-xs font-semibold uppercase tracking-wider", style: { fontSize: '10px' }, children: ["Participants (", totalParticipants, ")"] })] }), _jsx("div", { className: "flex flex-wrap gap-1.5", children: (booking.participants || ['Rajesh Kumar', 'Priya Singh', 'Amit Patel']).map((p, idx) => (_jsx("span", { className: "px-2.5 py-1 bg-primary-50/60 text-primary-700 rounded-lg text-xs font-medium border border-blue-100/30", children: p }, idx))) })] })] }), booking.status !== 'cancelled' && (_jsxs("div", { className: "flex flex-col items-center py-4 border-t border-gray-100", children: [_jsx("p", { className: "text-gray-400 text-xs mb-3", children: "Scan at room tablet to check-in" }), renderQRCode(booking.id), _jsx("p", { className: "text-gray-300 text-xs font-mono mt-2 tracking-widest", children: booking.id })] }))] })) : (_jsxs("div", { className: "space-y-5 flex flex-col h-full max-h-[58vh]", children: [_jsxs("div", { className: "bg-gray-50 border border-gray-150 p-4 rounded-2xl flex flex-col gap-2.5", children: [_jsxs("div", { className: "flex justify-between items-center", children: [_jsxs("div", { children: [_jsx("h4", { className: "text-gray-900 text-xs font-extrabold uppercase tracking-wider", children: "Consensus Status" }), _jsxs("p", { className: "text-gray-400 text-xs", children: [agreedUsers.length, " of ", totalParticipants, " agreed (", agreePercent, "%)"] })] }), _jsxs("div", { className: "flex gap-2", children: [_jsx("button", { onClick: () => user && toggleAgreement(booking.id, user.id, true), className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${userHasAgreed
                                                            ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm shadow-emerald-100'
                                                            : 'bg-white text-gray-500 hover:text-gray-800'}`, children: "Agree" }), _jsx("button", { onClick: () => user && toggleAgreement(booking.id, user.id, false), className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${(user && discussion.agreements[user.id] === false)
                                                            ? 'bg-red-500 text-white border-red-500 shadow-sm shadow-red-100'
                                                            : 'bg-white text-gray-500 hover:text-gray-800'}`, children: "Disagree" })] })] }), _jsx("div", { className: "w-full h-2 bg-gray-200 rounded-full overflow-hidden", children: _jsx("div", { className: `h-full rounded-full transition-all ${agreePercent >= 80 ? 'bg-emerald-500' : 'bg-[#e11d48]'}`, style: { width: `${agreePercent}%` } }) }), user?.name === booking.organizer && (_jsxs("label", { className: "flex items-center gap-2 cursor-pointer pt-1", children: [_jsx("input", { type: "checkbox", checked: discussion.require80Percent, onChange: (e) => toggleRequire80Percent(booking.id, e.target.checked), className: "rounded border-gray-300 text-[#e11d48] focus:ring-[#e11d48]" }), _jsx("span", { className: "text-gray-600 text-xs font-semibold", children: "Require 80% consensus before start" })] }))] }), _jsxs("div", { className: "space-y-2", children: [_jsx("div", { className: "flex items-center justify-between", children: _jsx("h4", { className: "text-gray-700 text-xs font-bold uppercase tracking-wider", children: "Quick Polls" }) }), discussion.polls.map((poll) => {
                                        const yesVotes = poll.votes.yes.length;
                                        const noVotes = poll.votes.no.length;
                                        const totalVotes = yesVotes + noVotes;
                                        return (_jsxs("div", { className: "bg-white border rounded-xl p-3 space-y-2 shadow-sm", children: [_jsx("p", { className: "text-gray-900 font-bold text-xs", children: poll.question }), _jsxs("div", { className: "flex gap-2", children: [_jsxs("button", { onClick: () => castVote(booking.id, poll.id, 'yes'), className: "flex-1 py-1 px-2 border rounded-lg bg-gray-50/50 hover:bg-primary-50 hover:border-primary-500 text-2xs font-semibold text-gray-700 flex items-center justify-between", children: [_jsx("span", { children: "Yes" }), _jsx("span", { className: "font-bold text-primary-700", children: yesVotes })] }), _jsxs("button", { onClick: () => castVote(booking.id, poll.id, 'no'), className: "flex-1 py-1 px-2 border rounded-lg bg-gray-50/50 hover:bg-red-50 hover:border-red-500 text-2xs font-semibold text-gray-700 flex items-center justify-between", children: [_jsx("span", { children: "No" }), _jsx("span", { className: "font-bold text-red-600", children: noVotes })] })] })] }, poll.id));
                                    }), _jsxs("form", { onSubmit: handleCreatePoll, className: "flex gap-2 mt-1", children: [_jsx("input", { type: "text", placeholder: "Ask yes/no question...", value: pollQuestion, onChange: (e) => setPollQuestion(e.target.value), className: "flex-1 h-8 px-3 border border-gray-200 rounded-xl text-xs focus:outline-none" }), _jsx("button", { type: "submit", className: "h-8 px-3 bg-[#e11d48] text-white rounded-xl text-xs font-semibold hover:bg-primary-700", children: "Add Poll" })] })] }), _jsxs("div", { className: "flex-1 flex flex-col min-h-0 space-y-3", children: [_jsxs("div", { className: "flex items-center justify-between border-b pb-2", children: [_jsxs("div", { className: "relative max-w-[200px]", children: [_jsx(Search, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400", size: 12 }), _jsx("input", { type: "text", placeholder: "Search chat...", value: msgSearch, onChange: (e) => setMsgSearch(e.target.value), className: "h-7 w-full pl-7 pr-3 border border-gray-200 rounded-lg text-2xs focus:outline-none" })] }), _jsx("button", { onClick: handleExportChat, className: "text-[#e11d48] text-xs hover:underline font-bold", children: "Export Chat Log" })] }), _jsx("div", { className: "flex-1 overflow-y-auto space-y-3 pr-1", children: filteredMessages.length === 0 ? (_jsx("p", { className: "text-gray-400 text-xs text-center py-6", children: "No discussion matches found." })) : (filteredMessages.map((msg) => {
                                            const isMe = user ? msg.senderId === user.id : false;
                                            const reactionsList = Object.keys(msg.reactions);
                                            return (_jsxs("div", { className: `flex items-start gap-2.5 ${isMe ? 'flex-row-reverse' : ''}`, children: [_jsx("div", { className: "w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center font-bold text-xs text-[#e11d48] flex-shrink-0", children: msg.avatar }), _jsxs("div", { className: "max-w-[75%] space-y-1", children: [_jsxs("div", { className: `flex items-center gap-1.5 text-3xs text-gray-400 ${isMe ? 'justify-end' : ''}`, children: [_jsx("span", { className: "font-bold text-gray-700", children: msg.senderName }), _jsx("span", { children: new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) })] }), _jsxs("div", { className: `p-3 rounded-2xl border ${isMe ? 'bg-[#e11d48] text-white border-[#e11d48]' : 'bg-gray-50 text-gray-800 border-gray-150'}`, children: [_jsx("p", { className: "text-xs whitespace-pre-line leading-relaxed", children: msg.text.split(' ').map((word, idx) => {
                                                                            if (word.startsWith('@')) {
                                                                                return _jsx("span", { className: "font-bold underline text-blue-200 mr-1", children: word }, idx);
                                                                            }
                                                                            return word + ' ';
                                                                        }) }), msg.attachments && msg.attachments.length > 0 && (_jsx("div", { className: "mt-2 space-y-1.5", children: msg.attachments.map((file, fIdx) => (_jsxs("div", { className: "p-2 bg-black/5 rounded-xl flex items-center justify-between text-3xs", children: [_jsx("span", { className: "truncate max-w-[120px] font-medium", children: file.name }), _jsxs("a", { href: "#", className: "underline font-bold", onClick: (ev) => ev.preventDefault(), children: ["Download (", file.size, ")"] })] }, fIdx))) }))] }), _jsxs("div", { className: `flex flex-wrap gap-1 mt-1 ${isMe ? 'justify-end' : ''}`, children: [reactionsList.map((emoji) => (_jsxs("button", { onClick: () => addReaction(booking.id, msg.id, emoji), className: "px-2 py-0.5 rounded-full border bg-white text-2xs hover:bg-gray-50 flex items-center gap-1 shadow-sm", title: msg.reactions[emoji].join(', '), children: [_jsx("span", { children: emoji }), _jsx("span", { className: "font-bold text-gray-500 text-3xs", children: msg.reactions[emoji].length })] }, emoji))), _jsx("button", { onClick: () => addReaction(booking.id, msg.id, '👍'), className: "w-5 h-5 rounded-full border bg-white flex items-center justify-center text-3xs text-gray-400 hover:bg-gray-50", children: "+" })] })] })] }, msg.id));
                                        })) }), _jsxs("form", { onSubmit: handleSendMessage, className: "space-y-2 pt-2 border-t", children: [uploadedFiles.length > 0 && (_jsx("div", { className: "flex flex-wrap gap-1.5 p-2 bg-primary-50/50 rounded-xl", children: uploadedFiles.map((file, idx) => (_jsxs("div", { className: "px-2.5 py-1 bg-white border border-blue-200 rounded-lg text-3xs flex items-center gap-1.5 text-primary-700", children: [_jsx("span", { className: "truncate max-w-[100px]", children: file.name }), _jsx("button", { type: "button", onClick: () => setUploadedFiles(prev => prev.filter((_, i) => i !== idx)), className: "font-bold text-red-500", children: "\u00D7" })] }, idx))) })), _jsxs("div", { className: "flex gap-2", children: [_jsx("button", { type: "button", onClick: () => fileInputRef.current?.click(), className: "w-10 h-10 border border-gray-200 rounded-xl hover:bg-gray-50 flex items-center justify-center text-gray-400 flex-shrink-0", children: _jsx(Paperclip, { size: 16 }) }), _jsx("input", { type: "file", ref: fileInputRef, onChange: handleFileUpload, className: "hidden" }), _jsx("input", { type: "text", placeholder: "Type message (@Name to mention)...", value: msgText, onChange: (e) => setMsgText(e.target.value), className: "flex-1 h-10 px-4 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-[#e11d48]" }), _jsx("button", { type: "submit", className: "w-10 h-10 bg-[#e11d48] hover:bg-primary-700 text-white rounded-xl flex items-center justify-center flex-shrink-0 shadow shadow-primary-100", children: _jsx(Send, { size: 15 }) })] })] })] })] })) }), booking.status !== 'cancelled' && (_jsxs("div", { className: "flex gap-3 p-6 pt-0 border-t border-gray-50 mt-4", children: [_jsx("button", { onClick: onClose, className: "flex-1 h-11 border border-gray-200 text-gray-600 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors", children: "Close" }), _jsx("button", { onClick: () => {
                                cancelBooking(booking.id);
                                onClose();
                            }, className: "flex-1 h-11 bg-red-500 hover:bg-red-600 text-white rounded-xl text-sm font-semibold transition-colors", children: "Cancel Booking" })] }))] }) }));
}
