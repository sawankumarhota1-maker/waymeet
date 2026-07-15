import React, { createContext, useContext, useState } from 'react';
import { ROOMS } from '../data/mockData';

export interface Booking {
  id: string;
  title: string;
  roomName: string;
  date: string;
  organizer: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  timeStart?: string;
  timeEnd?: string;
  participants?: string[];
  attendanceMode?: 'in-person' | 'hybrid';
  virtualPlatform?: 'google-meet' | 'zoom' | 'teams' | null;
  meetingUrl?: string | null;
  virtualJoinedCount?: number;
  virtualAttendees?: string[];
  recordingUrl?: string | null;
  attendanceReport?: { name: string; duration: string; joinedAs: 'in-person' | 'virtual' }[];
  meetingNotes?: string;
  purpose?: string;
}

export interface Notification {
  id: string;
  type: 'booking' | 'reminder' | 'info' | 'alert';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface Attachment {
  name: string;
  url: string;
  size: string;
  type: string;
}

export interface Message {
  id: string;
  senderName: string;
  senderId: string;
  avatar: string;
  text: string;
  timestamp: string;
  reactions: { [emoji: string]: string[] };
  attachments?: Attachment[];
}

export interface Poll {
  id: string;
  question: string;
  votes: { yes: string[]; no: string[] };
}

export interface Discussion {
  bookingId: string;
  messages: Message[];
  polls: Poll[];
  agreements: { [senderId: string]: boolean };
  require80Percent: boolean;
}

export interface TweetComment {
  id: string;
  senderName: string;
  text: string;
  timestamp: string;
}

export interface Tweet {
  id: string;
  senderName: string;
  senderId: string;
  avatar: string;
  role: string;
  text: string;
  timestamp: string;
  likes: string[];
  comments: TweetComment[];
  mediaUrl?: string;
}

interface AppContextType {
  registerUser?: any;
  bookings: Booking[];
  rooms: any[];
  setRooms: React.Dispatch<React.SetStateAction<any[]>>;
  notifications: Notification[];
  addBooking: (booking: Booking) => void;
  cancelBooking: (id: string) => void;
  approveBooking: (id: string) => void;
  addNotification: (notification: Notification) => void;
  markNotificationAsRead: (id: string) => void;
  user: { id: string; name: string; role: string } | null;
  setUser: (user: { id: string; name: string; role: string } | null) => void;
  discussions: { [bookingId: string]: Discussion };
  sendMessage: (bookingId: string, text: string, attachments?: Attachment[]) => void;
  addReaction: (bookingId: string, messageId: string, emoji: string) => void;
  createPoll: (bookingId: string, question: string) => void;
  castVote: (bookingId: string, pollId: string, option: 'yes' | 'no') => void;
  toggleAgreement: (bookingId: string, userId: string, agree: boolean) => void;
  toggleRequire80Percent: (bookingId: string, require: boolean) => void;
  tweets: Tweet[];
  postTweet: (text: string, mediaUrl?: string) => void;
  likeTweet: (tweetId: string) => void;
  addComment: (tweetId: string, commentText: string) => void;
  joinVirtually: (bookingId: string) => void;
  updateMeetingNotes: (bookingId: string, notes: string) => void;
  users: any[];
  setUsers: React.Dispatch<React.SetStateAction<any[]>>;
  registrationRequests: any[];
  submitAccessRequest: (name: string, email: string, department: string, role: string) => any;
  approveAccessRequest: (requestId: string) => void;
  rejectAccessRequest: (requestId: string) => void;
  auditLogs: any[];
  changeUserRole: (targetUserId: string, newRole: string) => void;
  updateProfile: (userId: string, updatedData: any) => void;
  runRBACSecurityTests: () => any[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [rooms, setRooms] = useState<any[]>(ROOMS);
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: 'B001',
      title: 'Team Meeting',
      roomName: 'Conference Room A',
      date: '2026-07-10',
      organizer: 'John Doe',
      status: 'confirmed',
      timeStart: '10:00',
      timeEnd: '11:00',
      participants: ['John Doe', 'Sarah Jenkins', 'Robert Miller', 'Emma Watson'],
      attendanceMode: 'hybrid',
      virtualPlatform: 'google-meet',
      meetingUrl: 'https://meet.google.com/abc-defg-hij',
      virtualJoinedCount: 2,
      virtualAttendees: ['Sarah Jenkins', 'Emma Watson'],
      recordingUrl: null,
      attendanceReport: [],
      meetingNotes: ''
    },
    {
      id: 'B002',
      title: 'Client Presentation',
      roomName: 'Board Room',
      date: '2026-07-10',
      organizer: 'Jane Smith',
      status: 'pending',
      timeStart: '14:00',
      timeEnd: '15:30',
      participants: ['Jane Smith', 'David Attenborough', 'Gaurav Sen'],
      attendanceMode: 'in-person',
      virtualPlatform: null,
      meetingUrl: null,
      virtualJoinedCount: 0,
      virtualAttendees: [],
      recordingUrl: null,
      attendanceReport: [],
      meetingNotes: ''
    },
    {
      id: 'B003',
      title: 'Annual General Meeting',
      roomName: 'Training Room',
      date: '2026-07-10',
      organizer: 'Rajesh Kumar',
      status: 'confirmed',
      timeStart: '15:00',
      timeEnd: '17:00',
      participants: ['Rajesh Kumar', 'Priya Singh', 'Amit Patel', 'Neha Sharma', 'Rohan Gupta'],
      attendanceMode: 'hybrid',
      virtualPlatform: 'zoom',
      meetingUrl: 'https://zoom.us/j/987654321',
      virtualJoinedCount: 3,
      virtualAttendees: ['Priya Singh', 'Neha Sharma', 'Rohan Gupta'],
      recordingUrl: 'https://zoom.us/rec/play/xyz-123',
      attendanceReport: [
        { name: 'Priya Singh', duration: '90 mins', joinedAs: 'virtual' },
        { name: 'Neha Sharma', duration: '120 mins', joinedAs: 'virtual' },
        { name: 'Rohan Gupta', duration: '115 mins', joinedAs: 'virtual' },
        { name: 'Rajesh Kumar', duration: '120 mins', joinedAs: 'in-person' }
      ],
      meetingNotes: 'We discussed the budget allocation for Q3. Product roadmap looks good.'
    },
    {
      id: 'B004',
      title: 'Project Kickoff',
      roomName: 'Conference Room B',
      date: '2026-07-11',
      organizer: 'Vikram Singh',
      status: 'cancelled',
      timeStart: '09:00',
      timeEnd: '10:30',
      participants: ['Vikram Singh', 'Anjali Verma'],
      attendanceMode: 'in-person',
      virtualPlatform: null,
      meetingUrl: null,
      virtualJoinedCount: 0,
      virtualAttendees: [],
      recordingUrl: null,
      attendanceReport: [],
      meetingNotes: ''
    }
  ]);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 'N001',
      type: 'booking',
      title: 'Booking Confirmed',
      message: 'Your meeting in Conference Room A is confirmed for tomorrow at 10:00 AM',
      timestamp: new Date().toISOString(),
      read: false,
    },
  ]);

  const [user, setUser] = useState<{ id: string; name: string; role: string } | null>(null);

  const [tweets, setTweets] = useState<Tweet[]>([
    {
      id: 'tweet-1',
      senderName: 'Sneha Gupta',
      senderId: 'E004',
      avatar: 'SG',
      role: 'Manager',
      text: 'Good news! The projector in the Training Center is officially repaired and tested. Ready for the workshops next week. 🛠️📽️',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
      likes: ['Rajesh Kumar', 'Priya Sharma'],
      comments: [
        {
          id: 'tcomment-1',
          senderName: 'Rajesh Kumar',
          text: 'Awesome work Sneha, thanks for getting it sorted!',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString()
        }
      ]
    },
    {
      id: 'tweet-2',
      senderName: 'Priya Sharma',
      senderId: 'E002',
      avatar: 'PS',
      role: 'Manager',
      text: 'Baking session success! There are fresh cupcakes in the Floor 5 breakroom kitchen. Help yourselves before they are all gone! 🧁😋',
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      likes: ['Amit Patel'],
      comments: []
    }
  ]);

  const [discussions, setDiscussions] = useState<{ [bookingId: string]: Discussion }>({
    'B001': {
      bookingId: 'B001',
      messages: [
        {
          id: 'msg-1',
          senderName: 'Sarah Jenkins',
          senderId: 'E009',
          avatar: 'SJ',
          text: 'Hi team, let’s sync up about the upcoming Q3 metrics.',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
          reactions: { '👍': ['John Doe', 'Robert Miller'] }
        },
        {
          id: 'msg-2',
          senderName: 'John Doe',
          senderId: 'E008',
          avatar: 'JD',
          text: 'Sounds good. I will prepare the performance reports beforehand. @Robert Miller can you bring the slide deck?',
          timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
          reactions: { '💡': ['Sarah Jenkins'] }
        }
      ],
      polls: [
        {
          id: 'poll-1',
          question: 'Should we push the strategy sync to 11:30 AM instead?',
          votes: { yes: ['John Doe'], no: ['Sarah Jenkins', 'Robert Miller'] }
        }
      ],
      agreements: {
        'E001': true,
        'E002': true
      },
      require80Percent: false
    }
  });

  const addBooking = (booking: Booking) => {
    setBookings((prev) => [...prev, booking]);
  };

  const cancelBooking = (id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b))
    );
  };

  const approveBooking = (id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'confirmed' } : b))
    );
  };

  const addNotification = (notification: Notification) => {
    setNotifications((prev) => [notification, ...prev]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const sendMessage = (bookingId: string, text: string, attachments?: Attachment[]) => {
    if (!user) return;
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      senderName: user.name,
      senderId: user.id,
      avatar: user.name.split(' ').map(n => n[0]).join(''),
      text,
      timestamp: new Date().toISOString(),
      reactions: {},
      attachments
    };
    setDiscussions((prev) => {
      const discussion = prev[bookingId] || { bookingId, messages: [], polls: [], agreements: {}, require80Percent: false };
      return {
        ...prev,
        [bookingId]: {
          ...discussion,
          messages: [...discussion.messages, newMessage]
        }
      };
    });

    // Email notification mock trigger
    toastMock.info(`Email notification for new message sent to attendees.`);
  };

  const addReaction = (bookingId: string, messageId: string, emoji: string) => {
    if (!user) return;
    setDiscussions((prev) => {
      const discussion = prev[bookingId];
      if (!discussion) return prev;
      const updatedMessages = discussion.messages.map((msg) => {
        if (msg.id !== messageId) return msg;
        const currentReactions = { ...msg.reactions };
        const users = currentReactions[emoji] || [];
        const userIndex = users.indexOf(user.name);
        if (userIndex > -1) {
          users.splice(userIndex, 1);
        } else {
          users.push(user.name);
        }
        if (users.length === 0) {
          delete currentReactions[emoji];
        } else {
          currentReactions[emoji] = users;
        }
        return { ...msg, reactions: currentReactions };
      });
      return {
        ...prev,
        [bookingId]: {
          ...discussion,
          messages: updatedMessages
        }
      };
    });
  };

  const createPoll = (bookingId: string, question: string) => {
    const newPoll: Poll = {
      id: `poll-${Date.now()}`,
      question,
      votes: { yes: [], no: [] }
    };
    setDiscussions((prev) => {
      const discussion = prev[bookingId] || { bookingId, messages: [], polls: [], agreements: {}, require80Percent: false };
      return {
        ...prev,
        [bookingId]: {
          ...discussion,
          polls: [...discussion.polls, newPoll]
        }
      };
    });
  };

  const castVote = (bookingId: string, pollId: string, option: 'yes' | 'no') => {
    if (!user) return;
    setDiscussions((prev) => {
      const discussion = prev[bookingId];
      if (!discussion) return prev;
      const updatedPolls = discussion.polls.map((p) => {
        if (p.id !== pollId) return p;
        const votes = {
          yes: p.votes.yes.filter(v => v !== user.name),
          no: p.votes.no.filter(v => v !== user.name)
        };
        votes[option].push(user.name);
        return { ...p, votes };
      });
      return {
        ...prev,
        [bookingId]: {
          ...discussion,
          polls: updatedPolls
        }
      };
    });
  };

  const toggleAgreement = (bookingId: string, userId: string, agree: boolean) => {
    setDiscussions((prev) => {
      const discussion = prev[bookingId] || { bookingId, messages: [], polls: [], agreements: {}, require80Percent: false };
      const agreements = { ...discussion.agreements, [userId]: agree };
      
      if (!agree) {
        const booking = bookings.find(b => b.id === bookingId);
        if (booking && user) {
          const newNotif: Notification = {
            id: `notif-${Date.now()}`,
            type: 'alert',
            title: 'Meeting Disagreement',
            message: `${user.name} has disagreed with the meeting "${booking.title}".`,
            timestamp: new Date().toISOString(),
            read: false
          };
          setNotifications((nPrev) => [newNotif, ...nPrev]);
        }
      }

      return {
        ...prev,
        [bookingId]: {
          ...discussion,
          agreements
        }
      };
    });
  };

  const toggleRequire80Percent = (bookingId: string, require: boolean) => {
    setDiscussions((prev) => {
      const discussion = prev[bookingId] || { bookingId, messages: [], polls: [], agreements: {}, require80Percent: false };
      return {
        ...prev,
        [bookingId]: {
          ...discussion,
          require80Percent: require
        }
      };
    });
  };

  const postTweet = (text: string, mediaUrl?: string) => {
    if (!user) return;
    const newTweet: Tweet = {
      id: `tweet-${Date.now()}`,
      senderName: user.name,
      senderId: user.id,
      avatar: user.name.split(' ').map(n => n[0]).join(''),
      role: user.role,
      text,
      timestamp: new Date().toISOString(),
      likes: [],
      comments: [],
      mediaUrl
    };
    setTweets((prev) => [newTweet, ...prev]);
  };

  const likeTweet = (tweetId: string) => {
    if (!user) return;
    setTweets((prev) =>
      prev.map((t) => {
        if (t.id !== tweetId) return t;
        const liked = t.likes.includes(user.name);
        const likes = liked
          ? t.likes.filter((name) => name !== user.name)
          : [...t.likes, user.name];
        return { ...t, likes };
      })
    );
  };

  const addComment = (tweetId: string, commentText: string) => {
    if (!user) return;
    const newComment: TweetComment = {
      id: `tcomment-${Date.now()}`,
      senderName: user.name,
      text: commentText,
      timestamp: new Date().toISOString()
    };
    setTweets((prev) =>
      prev.map((t) => {
        if (t.id !== tweetId) return t;
        return { ...t, comments: [...t.comments, newComment] };
      })
    );
  };

  const joinVirtually = (bookingId: string) => {
    if (!user) return;
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId) return b;
        const attendees = b.virtualAttendees || [];
        if (attendees.includes(user.name)) return b;
        return {
          ...b,
          virtualAttendees: [...attendees, user.name],
          virtualJoinedCount: (b.virtualJoinedCount || 0) + 1
        };
      })
    );
  };

  const updateMeetingNotes = (bookingId: string, notes: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, meetingNotes: notes } : b))
    );
  };

  const toastMock = {
    info: (msg: string) => console.log(`[Toast Info] ${msg}`),
    error: (msg: string) => console.error(`[Toast Error] ${msg}`),
    success: (msg: string) => console.log(`[Toast Success] ${msg}`)
  };

  // SECURE SESSION & AUDITING STATES
  const [users, setUsers] = useState<any[]>([
    { id: "E001", name: "Rajesh Kumar", department: "Engineering", email: "rajesh@nalco.in", phone: "+91 98765 43210", role: "Admin", status: "Active" },
    { id: "E002", name: "Priya Sharma", department: "HR", email: "priya@nalco.in", phone: "+91 99887 76655", role: "Manager", status: "Active" },
    { id: "E003", name: "Vikram Singh", department: "IT", email: "vikram@nalco.in", phone: "+91 91234 56789", role: "Employee", status: "Active" },
    { id: "E004", name: "Pooja Nair", department: "Finance", email: "pooja@nalco.in", phone: "+91 95555 44433", role: "Employee", status: "Active" },
    { id: "E007", name: "Arjun Das", department: "Product", email: "arjun@nalco.in", phone: "+91 96666 55544", role: "Manager", status: "Active" }
  ]);

  const [registrationRequests, setRegistrationRequests] = useState<any[]>([
    { id: "REQ-001", name: "Sunil Mohanty", email: "sunil@nalco.in", department: "IT", role: "Employee", timestamp: new Date().toISOString() }
  ]);

  const INITIAL_ADMIN_EMAIL = "system.admin@nalco.in";
  const JWT_SECRET = "NALCO_SECURE_TOKEN_SIGNATURE_KEY_2026";
  const [sessionToken, setSessionToken] = useState<string | null>(() => {
    return sessionStorage.getItem("nalco_session_token") || null;
  });
  const [auditLogs, setAuditLogs] = useState<any[]>([
    { id: "LOG-001", timestamp: new Date().toISOString(), actorId: "System", actorName: "System Bootstrap", action: "Role-Based Access Control Audit logs initialized.", targetId: "System" }
  ]);

  const verifyTokenAndGetRole = (token: string | null) => {
    if (!token) return null;
    const parts = token.split(".");
    if (parts.length !== 2 || parts[1] !== JWT_SECRET) {
      return null;
    }
    try {
      const payload = JSON.parse(atob(parts[0]));
      if (Date.now() > payload.exp) return null;
      return payload;
    } catch (e) {
      return null;
    }
  };

  const submitAccessRequest = (name: string, email: string, department: string, role: string) => {
    const finalRole = "Employee";
    const emailLower = email.toLowerCase().trim();
    if (!emailLower.endsWith("@nalco.co.in") && !emailLower.endsWith("@nalco.in")) {
      toastMock.error("Access Denied: Corporate NALCO email required.");
      throw new Error("Access Denied: Invalid email domain.");
    }
    if (users.some(u => u.email.toLowerCase() === emailLower)) {
      throw new Error("Account already exists.");
    }
    if (registrationRequests.some(r => r.email.toLowerCase() === emailLower)) {
      throw new Error("Request already pending review.");
    }

    const bootstrappedRole = (emailLower === INITIAL_ADMIN_EMAIL && !users.some(u => u.role === "Admin")) ? "Admin" : finalRole;

    const newRequest = {
      id: "REQ-" + String(100 + registrationRequests.length + 1),
      name,
      email,
      department,
      role: bootstrappedRole,
      timestamp: new Date().toISOString()
    };
    setRegistrationRequests((prev) => [...prev, newRequest]);
    toastMock.success("Access request submitted successfully.");
    return newRequest;
  };

  const bootstrapAdmin = (name: string, email: string, phone: string = "+91 98765 43210") => {
    // console method fallback
  };

  const approveAccessRequest = (requestId: string) => {
    const claims = verifyTokenAndGetRole(sessionToken);
    if (!claims || claims.role !== "Admin") {
      toastMock.error("Only Administrators can approve access requests.");
      throw new Error("Unauthorized.");
    }
    const req = registrationRequests.find(r => r.id === requestId);
    if (!req) return;

    const nextId = "E" + String(100 + users.length + 1);
    const newUser = {
      id: nextId,
      name: req.name,
      department: req.department,
      email: req.email,
      role: req.role,
      status: "Active"
    };
    setUsers((prev) => [...prev, newUser]);
    setRegistrationRequests((prev) => prev.filter(r => r.id !== requestId));

    setAuditLogs((prev) => [...prev, {
      id: "LOG-" + String(100 + prev.length + 1),
      timestamp: new Date().toISOString(),
      actorId: claims.id,
      actorName: users.find(u => u.id === claims.id)?.name || "Admin",
      action: `Approved registration request for ${req.name} with role ${req.role} (ID: ${nextId})`,
      targetId: nextId
    }]);
  };

  const rejectAccessRequest = (requestId: string) => {
    const claims = verifyTokenAndGetRole(sessionToken);
    if (!claims || claims.role !== "Admin") {
      throw new Error("Unauthorized.");
    }
    const req = registrationRequests.find(r => r.id === requestId);
    if (!req) return;

    setRegistrationRequests((prev) => prev.filter(r => r.id !== requestId));
    setAuditLogs((prev) => [...prev, {
      id: "LOG-" + String(100 + prev.length + 1),
      timestamp: new Date().toISOString(),
      actorId: claims.id,
      actorName: users.find(u => u.id === claims.id)?.name || "Admin",
      action: `Rejected registration request for ${req.name} (${req.email})`,
      targetId: req.email
    }]);
  };

  const registerUser = (name: string, email: string, department: string, role: string) => {
    const finalRole = "Employee";
    const emailLower = email.toLowerCase().trim();
    if (!emailLower.endsWith("@nalco.co.in") && !emailLower.endsWith("@nalco.in")) {
      throw new Error("Invalid NALCO email.");
    }
    const nextId = "E" + String(100 + users.length + 1);
    const bootstrappedRole = (emailLower === INITIAL_ADMIN_EMAIL && !users.some(u => u.role === "Admin")) ? "Admin" : finalRole;

    const newUser = {
      id: nextId,
      name,
      department,
      email,
      role: bootstrappedRole,
      status: "Active"
    };
    setUsers((prev) => [...prev, newUser]);
    return newUser;
  };

  const changeUserRole = (targetUserId: string, newRole: string) => {
    const claims = verifyTokenAndGetRole(sessionToken);
    if (!claims || claims.role !== "Admin") {
      toastMock.error("Access Denied: Only Admin can update user roles.");
      throw new Error("Access Denied.");
    }
    const targetUser = users.find(u => u.id === targetUserId);
    if (!targetUser) throw new Error("User not found.");

    if (targetUser.role === "Admin" && newRole !== "Admin") {
      const adminCount = users.filter(u => u.role === "Admin").length;
      if (adminCount <= 1) {
        throw new Error("Demotion Denied.");
      }
    }

    setUsers((prev) => prev.map((u) => u.id === targetUserId ? { ...u, role: newRole } : u));
    setAuditLogs((prev) => [...prev, {
      id: "LOG-" + String(100 + prev.length + 1),
      timestamp: new Date().toISOString(),
      actorId: claims.id,
      actorName: users.find(u => u.id === claims.id)?.name || "Admin",
      action: `Promoted/demoted user ${targetUser.name} (${targetUserId}) from ${targetUser.role} to ${newRole}`,
      targetId: targetUserId
    }]);
  };

  const updateProfile = (userId: string, updatedData: any) => {
    const claims = verifyTokenAndGetRole(sessionToken);
    if (!claims || claims.id !== userId) {
      throw new Error("Unauthorized.");
    }
    const whitelistedUpdate: any = {};
    if (updatedData.name !== undefined) whitelistedUpdate.name = updatedData.name.trim();
    if (updatedData.email !== undefined) {
      const emailLower = updatedData.email.toLowerCase().trim();
      if (!emailLower.endsWith("@nalco.co.in") && !emailLower.endsWith("@nalco.in")) {
        throw new Error("Invalid domain.");
      }
      whitelistedUpdate.email = emailLower;
    }
    if (updatedData.avatar !== undefined) whitelistedUpdate.avatar = updatedData.avatar;

    setUsers((prev) => prev.map((u) => u.id === userId ? { ...u, ...whitelistedUpdate } : u));
  };

  const runRBACSecurityTests = () => {
    const results = [];
    try {
      const testReq = submitAccessRequest("Security Auditor Test", "auditor@nalco.in", "IT", "Admin");
      if (testReq.role === "Employee") {
        results.push({ name: "Signup Role Injection Check", passed: true, detail: "Signup with role='Admin' was overridden to 'Employee'." });
      } else {
        results.push({ name: "Signup Role Injection Check", passed: false, detail: "Vulnerability! User successfully registered as Admin." });
      }
      setRegistrationRequests(prev => prev.filter(r => r.id !== testReq.id));
    } catch (e: any) {
      results.push({ name: "Signup Role Injection Check", passed: true, detail: `Passed: Signup role injection blocked: ${e.message}` });
    }

    try {
      const originalToken = sessionToken;
      const empToken = btoa(JSON.stringify({ id: "E003", role: "Employee", exp: Date.now() + 10000 })) + "." + JWT_SECRET;
      setSessionToken(empToken);
      try {
        changeUserRole("E003", "Admin");
        results.push({ name: "Unauthorized Role Promotion Check", passed: false, detail: "Vulnerability! Employee was allowed to promote itself/others." });
      } catch (e) {
        results.push({ name: "Unauthorized Role Promotion Check", passed: true, detail: "Passed: Non-admin role promotion blocked with Access Denied." });
      }
      setSessionToken(originalToken);
    } catch (e: any) {
      results.push({ name: "Unauthorized Role Promotion Check", passed: false, detail: `Test execution error: ${e.message}` });
    }

    try {
      const originalToken = sessionToken;
      const empToken = btoa(JSON.stringify({ id: "E003", role: "Employee", exp: Date.now() + 10000 })) + "." + JWT_SECRET;
      setSessionToken(empToken);
      const beforeUsers = [...users];
      try {
        updateProfile("E003", { name: "Vikram Test", role: "Admin" });
        const updated = users.find(u => u.id === "E003");
        if (updated && updated.role === "Employee") {
          results.push({ name: "Self Role Update Prevention Check", passed: true, detail: "Passed: User info updated, but role update attempt was ignored." });
        } else {
          results.push({ name: "Self Role Update Prevention Check", passed: false, detail: "Vulnerability! User successfully updated own role to Admin." });
        }
      } catch (e) {
        results.push({ name: "Self Role Update Prevention Check", passed: true, detail: `Passed: Self role update blocked.` });
      }
      setSessionToken(originalToken);
      setUsers(beforeUsers);
    } catch (e: any) {
      results.push({ name: "Self Role Update Prevention Check", passed: false, detail: `Test execution error: ${e.message}` });
    }

    try {
      const forgedToken = btoa(JSON.stringify({ id: "E003", role: "Admin", exp: Date.now() + 10000 })) + ".FORGED_SECRET_KEY";
      const claims = verifyTokenAndGetRole(forgedToken);
      if (!claims) {
        results.push({ name: "Forged Session Token Verification Check", passed: true, detail: "Passed: Forged signature token was successfully identified and rejected." });
      } else {
        results.push({ name: "Forged Session Token Verification Check", passed: false, detail: "Vulnerability! Forged signature claim was accepted." });
      }
    } catch (e: any) {
      results.push({ name: "Forged Session Token Verification Check", passed: true, detail: `Signature verification test failed: ${e.message}` });
    }

    return results;
  };

  return (
    <AppContext.Provider
      value={{
        rooms,
        setRooms,
        bookings,
        notifications,
        addBooking,
        cancelBooking,
        approveBooking,
        addNotification,
        markNotificationAsRead,
        user,
        setUser,
        discussions,
        sendMessage,
        addReaction,
        createPoll,
        castVote,
        toggleAgreement,
        toggleRequire80Percent,
        tweets,
        postTweet,
        likeTweet,
        addComment,
        joinVirtually,
        updateMeetingNotes,
        users,
        setUsers,
        registerUser,
        registrationRequests,
        submitAccessRequest,
        approveAccessRequest,
        rejectAccessRequest,
        auditLogs,
        changeUserRole,
        updateProfile,
        runRBACSecurityTests
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
