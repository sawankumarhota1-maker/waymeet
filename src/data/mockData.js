export const INITIAL_ROOMS = [
    {
        id: "room-1",
        name: "Boardroom Alpha",
        capacity: 20,
        floor: "Floor 5",
        image: "https://images.unsplash.com/photo-1686100510085-041504fa9528?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        facilities: ["Projector", "TV", "Whiteboard", "Video Conference", "Air Conditioning"],
        status: "available"
    },
    {
        id: "room-2",
        name: "Executive Suite",
        capacity: 10,
        floor: "Floor 5",
        image: "https://images.unsplash.com/photo-1686100511314-7d4a52987f2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        facilities: ["Projector", "TV", "Video Conference", "Air Conditioning"],
        status: "occupied"
    },
    {
        id: "room-3",
        name: "Innovation Hub",
        capacity: 15,
        floor: "Floor 3",
        image: "https://images.unsplash.com/photo-1740933084056-078fac872bff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        facilities: ["Projector", "Whiteboard", "Air Conditioning"],
        status: "available"
    },
    {
        id: "room-4",
        name: "Project Room A",
        capacity: 8,
        floor: "Floor 2",
        image: "https://images.unsplash.com/photo-1771147372627-7fffe86cf00b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        facilities: ["TV", "Whiteboard"],
        status: "available"
    },
    {
        id: "room-5",
        name: "Project Room B",
        capacity: 8,
        floor: "Floor 2",
        image: "https://images.unsplash.com/photo-1762176263996-a0713a49ee4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        facilities: ["TV", "Whiteboard", "Air Conditioning"],
        status: "occupied"
    },
    {
        id: "room-6",
        name: "Training Center",
        capacity: 30,
        floor: "Floor 4",
        image: "https://images.unsplash.com/photo-1772112334844-2eed0111e690?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        facilities: ["Projector", "TV", "Whiteboard", "Air Conditioning"],
        status: "available"
    },
    {
        id: "room-7",
        name: "Collaboration Space",
        capacity: 12,
        floor: "Floor 1",
        image: "https://images.unsplash.com/photo-1686100510085-041504fa9528?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        facilities: ["TV", "Whiteboard", "Air Conditioning"],
        status: "available"
    },
    {
        id: "room-8",
        name: "Video Conference Suite",
        capacity: 6,
        floor: "Floor 4",
        image: "https://images.unsplash.com/photo-1686100511314-7d4a52987f2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        facilities: ["TV", "Video Conference", "Air Conditioning"],
        status: "available"
    },
    {
        id: "room-9",
        name: "Small Meeting Room",
        capacity: 4,
        floor: "Floor 3",
        image: "https://images.unsplash.com/photo-1740933084056-078fac872bff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        facilities: ["TV", "Whiteboard"],
        status: "maintenance"
    },
    {
        id: "room-10",
        name: "Auditorium",
        capacity: 100,
        floor: "Floor 1",
        image: "https://images.unsplash.com/photo-1771147372627-7fffe86cf00b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        facilities: ["Projector", "TV", "Air Conditioning", "Video Conference"],
        status: "available"
    }
];
export const INITIAL_BOOKINGS = [
    {
        id: "BK-001",
        roomId: "room-1",
        roomName: "Boardroom Alpha",
        title: "Q3 Strategy Review",
        purpose: "Quarterly business strategy review and planning session",
        date: "2026-07-10",
        startTime: "09:00",
        endTime: "11:00",
        participants: ["Rajesh Kumar", "Priya Sharma", "Amit Patel", "Sneha Gupta"],
        type: "Strategy Meeting",
        equipment: ["Projector", "Video Conference"],
        notes: "Please prepare Q2 performance reports beforehand.",
        status: "confirmed",
        organizer: "Rajesh Kumar",
        floor: "Floor 5"
    },
    {
        id: "BK-002",
        roomId: "room-2",
        roomName: "Executive Suite",
        title: "Board Meeting",
        purpose: "Monthly board of directors meeting",
        date: "2026-07-10",
        startTime: "14:00",
        endTime: "16:00",
        participants: ["CEO", "CFO", "COO", "Board Directors"],
        type: "Board Meeting",
        equipment: ["Projector", "TV"],
        notes: "Confidential. Restricted access.",
        status: "confirmed",
        organizer: "CEO Office",
        floor: "Floor 5"
    },
    {
        id: "BK-003",
        roomId: "room-5",
        roomName: "Project Room B",
        title: "ERP Implementation Sync",
        purpose: "Weekly sync for ERP project team",
        date: "2026-07-10",
        startTime: "11:00",
        endTime: "12:00",
        participants: ["Vikram Singh", "Pooja Nair", "Rahul Mehta"],
        type: "Project Meeting",
        equipment: ["TV", "Whiteboard"],
        notes: "Bring project timeline update.",
        status: "confirmed",
        organizer: "Vikram Singh",
        floor: "Floor 2"
    },
    {
        id: "BK-004",
        roomId: "room-6",
        roomName: "Training Center",
        title: "Safety & Compliance Training",
        purpose: "Annual safety and compliance training for all staff",
        date: "2026-07-10",
        startTime: "15:00",
        endTime: "17:00",
        participants: ["All Floor 4 Staff"],
        type: "Training",
        equipment: ["Projector", "Whiteboard"],
        notes: "Mandatory attendance for all staff.",
        status: "confirmed",
        organizer: "HR Department",
        floor: "Floor 4"
    },
    {
        id: "BK-005",
        roomId: "room-3",
        roomName: "Innovation Hub",
        title: "Product Roadmap Planning",
        purpose: "Planning product development roadmap for H2 2026",
        date: "2026-07-11",
        startTime: "10:00",
        endTime: "12:00",
        participants: ["Product Team"],
        type: "Planning",
        equipment: ["Projector", "Whiteboard"],
        notes: "",
        status: "confirmed",
        organizer: "Arjun Das",
        floor: "Floor 3"
    },
    {
        id: "BK-006",
        roomId: "room-8",
        roomName: "Video Conference Suite",
        title: "Client Demo — TechCorp",
        purpose: "Live demo of Phase 2 implementation for TechCorp",
        date: "2026-07-11",
        startTime: "14:00",
        endTime: "15:00",
        participants: ["Sales Team", "TechCorp Client"],
        type: "Client Meeting",
        equipment: ["Video Conference", "TV"],
        notes: "Test video connection 30 min before.",
        status: "pending",
        organizer: "Sales Team",
        floor: "Floor 4"
    },
    {
        id: "BK-007",
        roomId: "room-4",
        roomName: "Project Room A",
        title: "Monthly Finance Review",
        purpose: "Monthly finance review and budget reconciliation",
        date: "2026-07-08",
        startTime: "09:00",
        endTime: "10:30",
        participants: ["Finance Team"],
        type: "Review Meeting",
        equipment: ["TV"],
        notes: "",
        status: "confirmed",
        organizer: "CFO Office",
        floor: "Floor 2"
    },
    {
        id: "BK-008",
        roomId: "room-7",
        roomName: "Collaboration Space",
        title: "HR Policy Review",
        purpose: "Reviewing and updating HR policies for FY 2026–27",
        date: "2026-07-09",
        startTime: "11:00",
        endTime: "12:00",
        participants: ["HR Team"],
        type: "Review Meeting",
        equipment: ["Whiteboard"],
        notes: "",
        status: "cancelled",
        organizer: "HR Manager",
        floor: "Floor 1"
    },
    {
        id: "BK-009",
        roomId: "room-1",
        roomName: "Boardroom Alpha",
        title: "Annual General Meeting",
        purpose: "Annual General Meeting for stakeholders",
        date: "2026-07-15",
        startTime: "10:00",
        endTime: "13:00",
        participants: ["All Stakeholders"],
        type: "AGM",
        equipment: ["Projector", "TV", "Video Conference"],
        notes: "Live streaming required.",
        status: "confirmed",
        organizer: "Management",
        floor: "Floor 5"
    },
    {
        id: "BK-010",
        roomId: "room-10",
        roomName: "Auditorium",
        title: "NALCO Foundation Day",
        purpose: "Company foundation day celebration event",
        date: "2026-07-16",
        startTime: "09:00",
        endTime: "12:00",
        participants: ["All Staff"],
        type: "Company Event",
        equipment: ["Projector", "TV"],
        notes: "Formal dress code required.",
        status: "confirmed",
        organizer: "Admin Team",
        floor: "Floor 1"
    },
    {
        id: "BK-011",
        roomId: "room-3",
        roomName: "Innovation Hub",
        title: "Hackathon Kick-off",
        purpose: "Internal hackathon kick-off and team formation",
        date: "2026-07-14",
        startTime: "09:00",
        endTime: "11:00",
        participants: ["Engineering Team", "IT Team"],
        type: "Workshop",
        equipment: ["Projector", "Whiteboard"],
        notes: "",
        status: "confirmed",
        organizer: "CTO Office",
        floor: "Floor 3"
    },
    {
        id: "BK-012",
        roomId: "room-6",
        roomName: "Training Center",
        title: "New Employee Orientation",
        purpose: "Onboarding session for new joiners",
        date: "2026-07-14",
        startTime: "14:00",
        endTime: "17:00",
        participants: ["New Joiners", "HR Team"],
        type: "Training",
        equipment: ["Projector", "Whiteboard"],
        notes: "",
        status: "pending",
        organizer: "HR Department",
        floor: "Floor 4"
    }
];
export const INITIAL_NOTIFICATIONS = [
    {
        id: "notif-1",
        type: "confirmed",
        title: "Booking Confirmed",
        message: "Your booking for Boardroom Alpha on July 10, 2026 at 09:00 AM has been confirmed.",
        timestamp: "2026-07-09T15:30:00",
        read: false
    },
    {
        id: "notif-2",
        type: "reminder",
        title: "Meeting Reminder",
        message: '"Q3 Strategy Review" starts in 30 minutes at 09:00 AM in Boardroom Alpha.',
        timestamp: "2026-07-10T08:30:00",
        read: false
    },
    {
        id: "notif-3",
        type: "cancelled",
        title: "Booking Cancelled",
        message: 'The booking "HR Policy Review" for Collaboration Space on July 9 has been cancelled.',
        timestamp: "2026-07-09T11:00:00",
        read: true
    },
    {
        id: "notif-4",
        type: "changed",
        title: "Room Changed",
        message: '"ERP Implementation Sync" has been moved from Project Room A to Project Room B.',
        timestamp: "2026-07-09T10:00:00",
        read: true
    },
    {
        id: "notif-5",
        type: "confirmed",
        title: "Booking Confirmed",
        message: "Your booking for Innovation Hub on July 11, 2026 at 10:00 AM has been confirmed.",
        timestamp: "2026-07-09T09:00:00",
        read: true
    },
    {
        id: "notif-6",
        type: "reminder",
        title: "Meeting Reminder",
        message: '"Safety & Compliance Training" is scheduled today at 15:00 in Training Center. Attendance is mandatory.',
        timestamp: "2026-07-10T07:00:00",
        read: false
    }
];
export const INITIAL_REPORTS = {
    mostBookedRooms: [
        { room: "Boardroom Alpha", bookings: 45 },
        { room: "Executive Suite", bookings: 38 },
        { room: "Innovation Hub", bookings: 32 },
        { room: "Training Center", bookings: 28 },
        { room: "Project Room A", bookings: 25 },
        { room: "Project Room B", bookings: 22 }
    ],
    roomUtilization: [
        { name: "Boardroom Alpha", value: 75 },
        { name: "Executive Suite", value: 63 },
        { name: "Innovation Hub", value: 53 },
        { name: "Training Center", value: 47 },
        { name: "Video Conf Suite", value: 40 },
        { name: "Others", value: 22 }
    ],
    peakHours: [
        { hour: "08:00", bookings: 4 },
        { hour: "09:00", bookings: 18 },
        { hour: "10:00", bookings: 22 },
        { hour: "11:00", bookings: 20 },
        { hour: "12:00", bookings: 8 },
        { hour: "13:00", bookings: 5 },
        { hour: "14:00", bookings: 19 },
        { hour: "15:00", bookings: 21 },
        { hour: "16:00", bookings: 15 },
        { hour: "17:00", bookings: 6 }
    ],
    departmentUsage: [
        { dept: "Engineering", bookings: 42 },
        { dept: "Finance", bookings: 28 },
        { dept: "HR", bookings: 22 },
        { dept: "Sales", bookings: 35 },
        { dept: "Management", bookings: 18 },
        { dept: "IT", bookings: 30 }
    ],
    monthlyTrends: [
        { month: "Jan", bookings: 95, cancelled: 8 },
        { month: "Feb", bookings: 110, cancelled: 12 },
        { month: "Mar", bookings: 125, cancelled: 10 },
        { month: "Apr", bookings: 118, cancelled: 15 },
        { month: "May", bookings: 132, cancelled: 9 },
        { month: "Jun", bookings: 145, cancelled: 11 },
        { month: "Jul", bookings: 89, cancelled: 6 }
    ]
};
export const INITIAL_USERS = [
    { id: "E001", name: "Rajesh Kumar", department: "Engineering", email: "rajesh@nalco.in", role: "Admin", status: "Active" },
    { id: "E002", name: "Priya Sharma", department: "HR", email: "priya@nalco.in", role: "Manager", status: "Active" },
    { id: "E003", name: "Vikram Singh", department: "IT", email: "vikram@nalco.in", role: "Employee", status: "Active" },
    { id: "E004", name: "Pooja Nair", department: "Finance", email: "pooja@nalco.in", role: "Employee", status: "Active" },
    { id: "E005", name: "Amit Patel", department: "Sales", email: "amit@nalco.in", role: "Manager", status: "Inactive" },
    { id: "E006", name: "Sneha Gupta", department: "Engineering", email: "sneha@nalco.in", role: "Employee", status: "Active" },
    { id: "E007", name: "Arjun Das", department: "Product", email: "arjun@nalco.in", role: "Manager", status: "Active" }
];
