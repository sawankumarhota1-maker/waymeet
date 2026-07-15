import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
        attendanceMode: 'in-person',
        virtualPlatform: 'google-meet',
    });
    const handleSubmit = (e) => {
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
            }
            else if (plat === 'zoom') {
                meetingUrl = `https://zoom.us/j/mock-zoom-${Math.random().toString(36).substring(2, 7)}`;
            }
            else {
                meetingUrl = `https://teams.microsoft.com/l/meetup-join/mock-teams-${Math.random().toString(36).substring(2, 7)}`;
            }
        }
        const booking = {
            id: `B${Date.now()}`,
            title: formData.title,
            roomName: selectedRoom.name,
            date: formData.date,
            organizer: 'Current User',
            status: 'pending',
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
    return (_jsxs("div", { className: "p-6 max-w-2xl mx-auto", children: [_jsxs("div", { className: "mb-8", children: [_jsx("h1", { className: "text-3xl font-bold text-gray-900 mb-2", children: "Book a Room" }), _jsx("p", { className: "text-gray-600", children: "Reserve a meeting room for your team." })] }), _jsx("div", { className: "bg-white rounded-2xl border border-gray-200 p-8", children: _jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-900 mb-2", children: "Meeting Title" }), _jsx("input", { type: "text", value: formData.title, onChange: (e) => setFormData({ ...formData, title: e.target.value }), placeholder: "e.g., Team Standup", className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500", required: true })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-900 mb-2", children: "Select Room" }), _jsxs("select", { value: formData.roomId, onChange: (e) => setFormData({ ...formData, roomId: e.target.value }), className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500", required: true, children: [_jsx("option", { value: "", children: "Choose a room" }), ROOMS.filter((r) => r.status === 'available').map((room) => (_jsxs("option", { value: room.id, children: [room.name, " - Capacity: ", room.capacity] }, room.id)))] })] }), _jsxs("div", { children: [_jsxs("label", { className: "block text-sm font-medium text-gray-900 mb-2 flex items-center gap-2", children: [_jsx(Calendar, { size: 16 }), "Date"] }), _jsx("input", { type: "date", value: formData.date, onChange: (e) => setFormData({ ...formData, date: e.target.value }), className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500", required: true })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsxs("label", { className: "block text-sm font-medium text-gray-900 mb-2 flex items-center gap-2", children: [_jsx(Clock, { size: 16 }), "Start Time"] }), _jsx("input", { type: "time", value: formData.startTime, onChange: (e) => setFormData({ ...formData, startTime: e.target.value }), className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500", required: true })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-900 mb-2", children: "End Time" }), _jsx("input", { type: "time", value: formData.endTime, onChange: (e) => setFormData({ ...formData, endTime: e.target.value }), className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500", required: true })] })] }), _jsxs("div", { children: [_jsxs("label", { className: "block text-sm font-medium text-gray-900 mb-2 flex items-center gap-2", children: [_jsx(Users, { size: 16 }), "Expected Participants"] }), _jsx("input", { type: "number", value: formData.participants, onChange: (e) => setFormData({
                                        ...formData,
                                        participants: parseInt(e.target.value),
                                    }), min: "1", className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-900 mb-2", children: "Attendance Mode" }), _jsxs("select", { value: formData.attendanceMode, onChange: (e) => setFormData({
                                                ...formData,
                                                attendanceMode: e.target.value,
                                            }), className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500", children: [_jsx("option", { value: "in-person", children: "In-Person Only" }), _jsx("option", { value: "hybrid", children: "Hybrid (In-Person + Virtual)" })] })] }), formData.attendanceMode === 'hybrid' && (_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-900 mb-2", children: "Meeting Platform" }), _jsxs("select", { value: formData.virtualPlatform || 'google-meet', onChange: (e) => setFormData({
                                                ...formData,
                                                virtualPlatform: e.target.value,
                                            }), className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500", children: [_jsx("option", { value: "google-meet", children: "Google Meet" }), _jsx("option", { value: "zoom", children: "Zoom Meeting" }), _jsx("option", { value: "teams", children: "Microsoft Teams" })] })] }))] }), _jsx("button", { type: "submit", className: "w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors", children: "Book Room" })] }) })] }));
}
