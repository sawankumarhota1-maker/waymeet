import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Building2, Shield, Users, User, ChevronRight, ChevronLeft, Mail, Clock, Lock, ShieldAlert, CheckCircle2, PlusSquare, Info } from 'lucide-react';
// Default initial users
const INITIAL_DEMO_USERS = [
    { id: 'E001', name: 'Rajesh Kumar', role: 'Admin', department: 'Engineering', email: 'rajesh@nalco.in', phone: '+91 98765 43210' },
    { id: 'E002', name: 'Priya Sharma', role: 'Manager', department: 'HR', email: 'priya@nalco.in', phone: '+91 99887 76655' },
    { id: 'E003', name: 'Vikram Singh', role: 'Employee', department: 'IT', email: 'vikram@nalco.in', phone: '+91 91234 56789' },
    { id: 'E004', name: 'Pooja Nair', role: 'Employee', department: 'Finance', email: 'pooja@nalco.in', phone: '+91 95555 44433' },
    { id: 'E007', name: 'Arjun Das', role: 'Manager', department: 'Product', email: 'arjun@nalco.in', phone: '+91 96666 55544' }
];
export function LoginScreen() {
    const [step, setStep] = useState('roles');
    const [selectedRole, setSelectedRole] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
    const [otpTimer, setOtpTimer] = useState(0);
    const [otpError, setOtpError] = useState('');
    const [attempts, setAttempts] = useState(0);
    const [locked, setLocked] = useState(false);
    const [generatedOtp, setGeneratedOtp] = useState('');
    const [adminId, setAdminId] = useState('');
    const [adminIdError, setAdminIdError] = useState('');
    // Dynamic user list (normally handled by state or backend)
    const [dynamicUsers, setDynamicUsers] = useState(INITIAL_DEMO_USERS);
    const [registrationRequests, setRegistrationRequests] = useState([
        { id: 'REQ-001', name: 'Sunil Mohanty', email: 'sunil@nalco.in', department: 'IT', role: 'Employee', timestamp: new Date().toISOString() }
    ]);
    // Registration states
    const [regName, setRegName] = useState('');
    const [regEmail, setRegEmail] = useState('');
    const [regDept, setRegDept] = useState('Engineering');
    const [regRole, setRegRole] = useState('Employee');
    const [regError, setRegError] = useState('');
    const otpRefs = useRef([]);
    const navigate = useNavigate();
    const { setUser } = useApp();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const loginImages = [
        'media__1783873118452.jpg',
        'media__1783873118459.jpg',
        'media__1783873118460.jpg',
        'media__1783873118474.jpg',
        'media__1783873118475.jpg'
    ];
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % loginImages.length);
        }, 4500);
        return () => clearInterval(interval);
    }, []);
    useEffect(() => {
        if (otpTimer <= 0)
            return;
        const t = setTimeout(() => setOtpTimer(otpTimer - 1), 1000);
        return () => clearTimeout(t);
    }, [otpTimer]);
    const roleCategories = [
        {
            role: 'Admin',
            icon: _jsx(Shield, { size: 24 }),
            color: 'from-rose-600 to-rose-700',
            ringColor: 'ring-rose-200',
            tagBg: 'bg-rose-50 text-rose-700 border-rose-100',
            desc: 'Full system access · Secure verification required',
            users: dynamicUsers.filter((u) => u.role === 'Admin'),
        },
        {
            role: 'Manager',
            icon: _jsx(Users, { size: 24 }),
            color: 'from-amber-500 to-orange-600',
            ringColor: 'ring-amber-200',
            tagBg: 'bg-amber-50 text-amber-700 border-amber-100',
            desc: 'Approve bookings · View reports & analytics',
            users: dynamicUsers.filter((u) => u.role === 'Manager'),
        },
        {
            role: 'Employee',
            icon: _jsx(User, { size: 24 }),
            color: 'from-sky-500 to-blue-600',
            ringColor: 'ring-sky-200',
            tagBg: 'bg-sky-50 text-sky-700 border-sky-100',
            desc: 'Book rooms · Submit requests for approval',
            users: dynamicUsers.filter((u) => u.role === 'Employee'),
        },
    ];
    const maskEmail = (email) => {
        if (!email)
            return '***@nalco.co.in';
        const [local, domain] = email.split('@');
        if (local.length <= 3)
            return local[0] + '***@' + domain;
        return local.slice(0, 3) + '***@' + domain;
    };
    const maskPhone = (phone) => {
        if (!phone)
            return '+91 ******0000';
        return phone.slice(0, 7) + '******' + phone.slice(-4);
    };
    const sendOtp = () => {
        const otp = String(Math.floor(100000 + Math.random() * 900000));
        setGeneratedOtp(otp);
        setOtpTimer(300);
        setOtpDigits(['', '', '', '', '', '']);
        setOtpError('');
        console.log(`Demo OTP for ${selectedUser?.name}: ${otp}`);
    };
    const handleUserSelect = (user) => {
        if (locked)
            return;
        setSelectedUser(user);
        setStep('otp');
        setOtpDigits(['', '', '', '', '', '']);
        setOtpError('');
        setTimeout(() => {
            const otp = String(Math.floor(100000 + Math.random() * 900000));
            setGeneratedOtp(otp);
            setOtpTimer(300);
            console.log(`Demo OTP for ${user.name}: ${otp}`);
        }, 400);
    };
    const handleAdminIdSubmit = (e) => {
        e.preventDefault();
        if (!adminId.trim()) {
            setAdminIdError('Please enter Admin Employee ID.');
            return;
        }
        const matchedAdmin = dynamicUsers.find((u) => u.id.toUpperCase() === adminId.trim().toUpperCase() && u.role === 'Admin');
        if (matchedAdmin) {
            setAdminIdError('');
            setSelectedUser(matchedAdmin);
            setStep('otp');
            setOtpDigits(['', '', '', '', '', '']);
            setOtpError('');
            setTimeout(() => {
                const otp = String(Math.floor(100000 + Math.random() * 900000));
                setGeneratedOtp(otp);
                setOtpTimer(300);
                console.log(`Demo Admin OTP: ${otp}`);
            }, 400);
        }
        else {
            setAdminIdError('Invalid Admin Employee ID. Access Denied.');
        }
    };
    const handleRegistrationSubmit = (e) => {
        e.preventDefault();
        setRegError('');
        if (!regName.trim() || !regEmail.trim()) {
            setRegError('Please fill in all fields.');
            return;
        }
        const emailLower = regEmail.toLowerCase().trim();
        if (!emailLower.endsWith('@nalco.co.in') && !emailLower.endsWith('@nalco.in')) {
            setRegError('Access Denied: Only @nalco.co.in or @nalco.in domains are permitted.');
            return;
        }
        if (regRole === 'Admin') {
            setRegError('Security Violation: Admin requests are prohibited.');
            return;
        }
        const newRequest = {
            id: 'REQ-' + String(100 + registrationRequests.length + 1),
            name: regName.trim(),
            email: regEmail.trim(),
            department: regDept,
            role: regRole,
            timestamp: new Date().toISOString()
        };
        setRegistrationRequests((prev) => [...prev, newRequest]);
        setRegName('');
        setRegEmail('');
        setRegDept('Engineering');
        setRegRole('Employee');
        setRegError('');
        setStep('roles');
    };
    const handleOtpChange = (index, value) => {
        if (locked)
            return;
        if (value.length > 1)
            value = value.slice(-1);
        if (value && !/^\d$/.test(value))
            return;
        const newDigits = [...otpDigits];
        newDigits[index] = value;
        setOtpDigits(newDigits);
        setOtpError('');
        if (value && index < 5 && otpRefs.current[index + 1]) {
            otpRefs.current[index + 1]?.focus();
        }
        if (value && index === 5) {
            const fullOtp = newDigits.join('');
            if (fullOtp.length === 6) {
                verifyOtp(fullOtp);
            }
        }
    };
    const handleOtpKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
            otpRefs.current[index - 1]?.focus();
        }
        if (e.key === 'Enter') {
            const fullOtp = otpDigits.join('');
            if (fullOtp.length === 6)
                verifyOtp(fullOtp);
        }
    };
    const handleOtpPaste = (e) => {
        e.preventDefault();
        const paste = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
        if (paste.length === 6) {
            const newDigits = paste.split('');
            setOtpDigits(newDigits);
            if (otpRefs.current[5])
                otpRefs.current[5]?.focus();
            setTimeout(() => verifyOtp(paste), 200);
        }
    };
    const verifyOtp = async (code) => {
        if (locked || !selectedUser)
            return;
        setLoading(true);
        await new Promise((r) => setTimeout(r, 600));
        if (code === generatedOtp) {
            setUser({
                id: selectedUser.id,
                name: selectedUser.name,
                role: selectedUser.role
            });
            navigate('/dashboard');
        }
        else {
            const newAttempts = attempts + 1;
            setAttempts(newAttempts);
            if (newAttempts >= 3) {
                setLocked(true);
                setOtpError('Account locked. Too many failed attempts. Please contact IT support.');
            }
            else {
                setOtpError(`Invalid OTP. ${3 - newAttempts} attempt(s) remaining.`);
            }
            setOtpDigits(['', '', '', '', '', '']);
            if (otpRefs.current[0])
                otpRefs.current[0]?.focus();
        }
        setLoading(false);
    };
    const formatTime = (secs) => {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };
    const goBack = () => {
        if (step === 'otp') {
            if (selectedUser?.role === 'Admin') {
                setStep('admin-login');
                setSelectedUser(null);
            }
            else {
                setStep('users');
                setSelectedUser(null);
            }
            setOtpTimer(0);
            setAttempts(0);
            setLocked(false);
            setOtpError('');
        }
        else {
            setStep('roles');
            setSelectedRole(null);
            setAdminId('');
            setAdminIdError('');
            setRegError('');
        }
    };
    return (_jsxs("div", { className: "min-h-screen flex bg-gray-50 w-full", children: [_jsxs("div", { className: "hidden lg:flex lg:w-[45%] relative overflow-hidden bg-gray-950", children: [_jsx("div", { className: "absolute inset-0 z-0", children: loginImages.map((img, idx) => (_jsx("img", { src: img, alt: "NALCO Facilities", className: `absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${idx === currentImageIndex ? 'opacity-35 scale-100' : 'opacity-0 scale-105'}` }, img))) }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-gray-950 via-primary-900/30 to-transparent z-10" }), _jsx("div", { className: "absolute top-16 left-16 w-64 h-64 rounded-full bg-white/5 blur-3xl z-20" }), _jsx("div", { className: "absolute bottom-16 right-8 w-80 h-80 rounded-full bg-rose-500/10 blur-3xl z-20" }), _jsx("div", { className: "absolute inset-0 flex flex-col items-center justify-center p-12 z-20", children: _jsxs("div", { className: "w-full max-w-sm text-center text-white space-y-6", children: [_jsx("div", { className: "w-16 h-16 mx-auto rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-2xl", children: _jsx(Building2, { size: 32 }) }), _jsxs("div", { children: [_jsx("h2", { className: "text-3xl font-extrabold tracking-tight", children: "NALCO" }), _jsx("p", { className: "text-white/50 text-sm mt-1", children: "Meeting Room Booking System" })] }), _jsxs("div", { className: "backdrop-blur-md bg-white/10 rounded-2xl border border-white/15 p-5 text-left space-y-3", children: [_jsx("p", { className: "text-white/80 text-xs leading-relaxed", children: "Secured with multi-layer authentication. Access requests require manual IT Admin approval." }), _jsxs("div", { className: "grid grid-cols-4 gap-2 text-center", children: [_jsxs("div", { className: "p-2 rounded-xl bg-white/10", children: [_jsx(Mail, { size: 16, className: "mx-auto mb-1 text-rose-300" }), _jsx("div", { className: "text-white/60 font-semibold uppercase tracking-wider text-[7px]", children: "Email OTP" })] }), _jsxs("div", { className: "p-2 rounded-xl bg-white/10", children: [_jsx(Clock, { size: 16, className: "mx-auto mb-1 text-rose-300" }), _jsx("div", { className: "text-white/60 font-semibold uppercase tracking-wider text-[7px]", children: "5m Expiry" })] }), _jsxs("div", { className: "p-2 rounded-xl bg-white/10", children: [_jsx(Lock, { size: 16, className: "mx-auto mb-1 text-rose-300" }), _jsx("div", { className: "text-white/60 font-semibold uppercase tracking-wider text-[7px]", children: "3 Att. Lock" })] }), _jsxs("div", { className: "p-2 rounded-xl bg-white/10", children: [_jsx(Shield, { size: 16, className: "mx-auto mb-1 text-rose-300" }), _jsx("div", { className: "text-white/60 font-semibold uppercase tracking-wider text-[7px]", children: "Session" })] })] })] })] }) })] }), _jsx("div", { className: "flex-1 flex items-center justify-center p-6 md:p-10 overflow-y-auto animate-route-enter", children: _jsxs("div", { className: "w-full max-w-lg", children: [_jsxs("div", { className: "lg:hidden flex items-center gap-3 mb-8", children: [_jsx("div", { className: "w-10 h-10 rounded-xl bg-rose-600 flex items-center justify-center text-white shadow-lg", children: _jsx(Building2, { size: 20 }) }), _jsxs("div", { children: [_jsx("h1", { className: "text-gray-900 font-extrabold text-lg leading-none", children: "NALCO" }), _jsx("p", { className: "text-gray-400 text-xs", children: "Meeting Room System" })] })] }), _jsxs("div", { className: "mb-8", children: [_jsxs("h2", { className: "text-gray-900 text-2xl font-extrabold tracking-tight", children: [step === 'roles' && 'Choose your role', step === 'users' && 'Select your profile', step === 'admin-login' && 'Admin Credentials Check', step === 'register' && 'Request Access Portal', step === 'otp' && 'Verify your identity'] }), _jsxs("p", { className: "text-gray-500 text-sm mt-1", children: [step === 'roles' && 'Tap your access level to see available profiles.', step === 'users' && 'Select your account. An OTP will be sent to your email.', step === 'admin-login' && 'Please enter your NALCO Admin Employee ID to request OTP.', step === 'register' && 'Submit an access request. An Administrator must approve your request before you can log in.', step === 'otp' && `Enter the 6-digit code sent to ${selectedUser?.phone ? `${maskEmail(selectedUser.email)} and ${maskPhone(selectedUser.phone)}` : maskEmail(selectedUser?.email || '')}`] })] }), loading && (_jsxs("div", { className: "text-center py-12", children: [_jsx("div", { className: "w-10 h-10 mx-auto border-4 border-rose-200 border-t-rose-600 rounded-full animate-spin" }), _jsx("p", { className: "text-gray-500 text-sm mt-4 font-semibold", children: "Verifying..." })] })), !loading && step === 'roles' && (_jsxs("div", { className: "space-y-6", children: [_jsx("div", { className: "grid grid-cols-1 gap-4", children: roleCategories.map((cat) => (_jsxs("button", { onClick: () => {
                                            if (cat.role === 'Admin') {
                                                setStep('admin-login');
                                            }
                                            else {
                                                setSelectedRole(cat);
                                                setStep('users');
                                            }
                                        }, className: "bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-5 hover:shadow-lg hover:border-gray-200 transition-all text-left group cursor-pointer", children: [_jsx("div", { className: `w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform`, children: cat.icon }), _jsxs("div", { className: "flex-1 min-w-0", children: [_jsxs("div", { className: "flex items-center gap-2 mb-0.5", children: [_jsx("span", { className: "text-gray-900 font-extrabold text-base", children: cat.role }), cat.role !== 'Admin' ? (_jsxs("span", { className: `px-2 py-0.5 rounded-full text-[9px] font-bold border ${cat.tagBg}`, children: [cat.users.length, " ", cat.users.length === 1 ? 'profile' : 'profiles'] })) : (_jsx("span", { className: "px-2 py-0.5 rounded-full text-[9px] font-bold border bg-red-50 text-red-700 border-red-100", children: "Secure Portal" }))] }), _jsx("p", { className: "text-gray-400 text-xs font-medium leading-snug", children: cat.desc })] }), _jsx(ChevronRight, { className: "text-gray-300 group-hover:text-rose-500 transition-colors flex-shrink-0", size: 18 })] }, cat.role))) }), _jsx("div", { className: "pt-4 border-t border-gray-100 flex items-center justify-center", children: _jsxs("button", { onClick: () => setStep('register'), className: "flex items-center gap-2 px-5 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold transition-all shadow-sm cursor-pointer", children: [_jsx(PlusSquare, { size: 16, className: "text-gray-500" }), _jsx("span", { children: "Request Account Access" })] }) })] })), !loading && step === 'users' && selectedRole && (_jsxs("div", { children: [_jsxs("button", { onClick: goBack, className: "flex items-center gap-1.5 text-gray-500 hover:text-gray-900 text-sm font-semibold mb-5 transition-colors cursor-pointer", children: [_jsx(ChevronLeft, { size: 15 }), _jsx("span", { children: "Back to roles" })] }), selectedRole.users.length === 0 ? (_jsxs("div", { className: "bg-white rounded-2xl border border-gray-100 p-8 text-center space-y-4", children: [_jsx("div", { className: "w-12 h-12 mx-auto rounded-full bg-gray-50 flex items-center justify-center text-gray-400", children: _jsx(User, { size: 20 }) }), _jsxs("div", { children: [_jsx("p", { className: "text-gray-900 font-bold", children: "No registered profiles" }), _jsx("p", { className: "text-gray-400 text-xs mt-1", children: "Please request access to get started." })] }), _jsx("button", { onClick: () => setStep('register'), className: "px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all shadow", children: "Request Access" })] })) : (_jsx("div", { className: "grid grid-cols-1 gap-3.5", children: selectedRole.users.map((user) => (_jsxs("button", { onClick: () => handleUserSelect(user), className: "bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4 hover:shadow-lg hover:border-gray-200 transition-all text-left group cursor-pointer", children: [_jsx("div", { className: `w-14 h-14 rounded-full bg-gradient-to-br ${selectedRole.color} flex items-center justify-center text-white font-extrabold text-lg shadow-lg ring-4 ${selectedRole.ringColor} flex-shrink-0 group-hover:scale-110 transition-transform`, children: user.name
                                                    .split(' ')
                                                    .map((n) => n[0])
                                                    .join('') }), _jsxs("div", { className: "flex-1 min-w-0", children: [_jsx("p", { className: "text-gray-900 font-extrabold text-sm leading-snug", children: user.name }), _jsxs("p", { className: "text-gray-400 text-xs font-medium mt-0.5", children: [user.department, " \u00B7 ", maskEmail(user.email)] }), _jsxs("div", { className: "flex items-center gap-2 mt-1.5", children: [_jsx("span", { className: `px-2 py-0.5 rounded text-[8.5px] font-bold border ${selectedRole.tagBg}`, children: user.role }), _jsx("span", { className: "text-gray-300 text-[9px] font-mono", children: user.id })] })] }), _jsxs("div", { className: "flex items-center gap-1.5 bg-rose-50 text-rose-600 px-3 py-1.5 rounded-xl text-xs font-bold flex-shrink-0", children: [_jsx(Mail, { size: 12 }), _jsx("span", { children: "Send OTP" })] })] }, user.id))) }))] })), !loading && step === 'admin-login' && (_jsxs("div", { children: [_jsxs("button", { onClick: goBack, className: "flex items-center gap-1.5 text-gray-500 hover:text-gray-900 text-sm font-semibold mb-5 transition-colors cursor-pointer", children: [_jsx(ChevronLeft, { size: 15 }), _jsx("span", { children: "Back to roles" })] }), _jsxs("form", { onSubmit: handleAdminIdSubmit, className: "bg-white rounded-2xl border border-gray-100 p-6 space-y-4", children: [_jsxs("div", { className: "space-y-1", children: [_jsx("label", { className: "text-sm font-semibold text-gray-700 block", children: "Admin Employee ID" }), _jsxs("div", { className: "relative", children: [_jsx(User, { className: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400", size: 16 }), _jsx("input", { type: "text", placeholder: "Enter your Admin E-number (e.g. E001)", value: adminId, onChange: (e) => setAdminId(e.target.value), className: "w-full pl-10 pr-4 h-11 rounded-xl border border-gray-200 focus:outline-none focus:border-rose-500" })] }), adminIdError && _jsx("p", { className: "text-red-500 text-xs font-semibold mt-1", children: adminIdError })] }), _jsxs("button", { type: "submit", className: "w-full h-11 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow cursor-pointer", children: [_jsx(Shield, { size: 16 }), _jsx("span", { children: "Verify & Send OTP" })] })] })] })), !loading && step === 'register' && (_jsxs("div", { children: [_jsxs("button", { onClick: goBack, className: "flex items-center gap-1.5 text-gray-500 hover:text-gray-900 text-sm font-semibold mb-5 transition-colors cursor-pointer", children: [_jsx(ChevronLeft, { size: 15 }), _jsx("span", { children: "Back to roles" })] }), _jsxs("form", { onSubmit: handleRegistrationSubmit, className: "bg-white rounded-2xl border border-gray-100 p-6 space-y-4", children: [_jsxs("div", { className: "space-y-1", children: [_jsx("label", { className: "text-sm font-semibold text-gray-700 block", children: "Full Name" }), _jsx("input", { type: "text", required: true, placeholder: "e.g. Ramesh Chandra", value: regName, onChange: (e) => setRegName(e.target.value), className: "w-full px-4 h-11 rounded-xl border border-gray-200 focus:outline-none" })] }), _jsxs("div", { className: "space-y-1", children: [_jsx("label", { className: "text-sm font-semibold text-gray-700 block", children: "Corporate Email" }), _jsx("input", { type: "email", required: true, placeholder: "e.g. ramesh@nalco.in", value: regEmail, onChange: (e) => setRegEmail(e.target.value), className: "w-full px-4 h-11 rounded-xl border border-gray-200 focus:outline-none" })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { className: "space-y-1", children: [_jsx("label", { className: "text-sm font-semibold text-gray-700 block", children: "Department" }), _jsx("select", { value: regDept, onChange: (e) => setRegDept(e.target.value), className: "w-full px-3 h-11 rounded-xl border border-gray-200 focus:outline-none bg-white", children: ['Engineering', 'HR', 'IT', 'Finance', 'Product', 'Sales'].map((dept) => (_jsx("option", { value: dept, children: dept }, dept))) })] }), _jsxs("div", { className: "space-y-1", children: [_jsx("label", { className: "text-sm font-semibold text-gray-700 block", children: "Requested Role" }), _jsxs("select", { value: regRole, onChange: (e) => setRegRole(e.target.value), className: "w-full px-3 h-11 rounded-xl border border-gray-200 focus:outline-none bg-white", children: [_jsx("option", { value: "Employee", children: "Employee (Book Rooms)" }), _jsx("option", { value: "Manager", children: "Manager (Approve Bookings)" })] })] })] }), regError && _jsx("p", { className: "text-red-500 text-xs font-semibold", children: regError }), _jsxs("button", { type: "submit", className: "w-full h-11 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow cursor-pointer", children: [_jsx(PlusSquare, { size: 16 }), _jsx("span", { children: "Submit Access Request" })] })] })] })), !loading && step === 'otp' && selectedUser && (_jsxs("div", { children: [_jsxs("button", { onClick: goBack, className: "flex items-center gap-1.5 text-gray-500 hover:text-gray-900 text-sm font-semibold mb-5 transition-colors cursor-pointer", children: [_jsx(ChevronLeft, { size: 15 }), _jsx("span", { children: "Back" })] }), _jsxs("div", { className: "bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4 mb-6", children: [_jsx("div", { className: `w-12 h-12 rounded-full bg-gradient-to-br ${selectedRole?.color || 'from-rose-600 to-rose-700'} flex items-center justify-center text-white font-extrabold text-base shadow-lg ring-4 ${selectedRole?.ringColor || 'ring-rose-200'} flex-shrink-0`, children: selectedUser.name
                                                .split(' ')
                                                .map((n) => n[0])
                                                .join('') }), _jsxs("div", { className: "flex-1 min-w-0", children: [_jsx("p", { className: "text-gray-900 font-extrabold text-sm", children: selectedUser.name }), _jsxs("p", { className: "text-gray-400 text-xs", children: [selectedUser.role, " \u00B7 ", selectedUser.department] })] }), _jsxs("div", { className: "flex items-center gap-1.5 text-green-600 text-xs font-bold", children: [_jsx(CheckCircle2, { size: 14 }), _jsx("span", { children: "Identified" })] })] }), _jsxs("div", { className: "bg-white rounded-2xl border border-gray-100 p-6 space-y-5", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center", children: _jsx(Mail, { size: 18, className: "text-rose-600" }) }), _jsxs("div", { children: [_jsx("p", { className: "text-gray-900 text-sm font-bold", children: "Email Verification" }), _jsxs("p", { className: "text-gray-400 text-xs", children: ["Code sent to ", maskEmail(selectedUser.email)] })] }), otpTimer > 0 && (_jsx("div", { className: `ml-auto px-2.5 py-1 rounded-lg text-xs font-bold ${otpTimer < 60 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`, children: formatTime(otpTimer) }))] }), _jsx("div", { className: "flex justify-center gap-2.5", children: otpDigits.map((digit, i) => (_jsx("input", { ref: (el) => (otpRefs.current[i] = el), type: "text", inputMode: "numeric", maxLength: 1, value: digit, disabled: locked, onChange: (e) => handleOtpChange(i, e.target.value), onKeyDown: (e) => handleOtpKeyDown(i, e), onPaste: i === 0 ? handleOtpPaste : undefined, className: `w-12 h-14 text-center text-xl font-extrabold rounded-xl border-2 focus:outline-none transition-all ${locked
                                                    ? 'border-red-200 bg-red-50 text-red-400 cursor-not-allowed'
                                                    : digit
                                                        ? 'border-rose-400 bg-rose-50 text-gray-900'
                                                        : 'border-gray-200 bg-gray-50 text-gray-900 focus:border-rose-500 focus:bg-white'}` }, i))) }), otpError && (_jsxs("div", { className: "flex items-center gap-2 p-3 bg-red-50 border border-red-100 rounded-xl", children: [_jsx(ShieldAlert, { size: 14, className: "text-red-500 flex-shrink-0" }), _jsx("p", { className: "text-red-600 text-xs font-semibold", children: otpError })] })), attempts > 0 && !locked && (_jsxs("div", { className: "flex items-center gap-1.5 justify-center", children: [[0, 1, 2].map((i) => (_jsx("div", { className: `w-2 h-2 rounded-full ${i < attempts ? 'bg-red-400' : 'bg-gray-200'}` }, i))), _jsxs("span", { className: "text-gray-400 text-xs ml-1", children: [3 - attempts, " attempts left"] })] })), !locked && (_jsxs("button", { onClick: () => {
                                                const fullOtp = otpDigits.join('');
                                                if (fullOtp.length === 6)
                                                    verifyOtp(fullOtp);
                                            }, disabled: otpDigits.join('').length < 6, className: "w-full h-11 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-rose-100 cursor-pointer", children: [_jsx(CheckCircle2, { size: 16 }), _jsx("span", { children: "Verify & Sign In" })] })), !locked && (_jsx("div", { className: "text-center", children: otpTimer > 0 ? (_jsxs("p", { className: "text-gray-400 text-xs", children: ["Resend available in ", _jsx("span", { className: "font-bold text-gray-600", children: formatTime(otpTimer) })] })) : (_jsxs("button", { onClick: sendOtp, className: "text-rose-600 hover:text-rose-700 text-xs font-bold transition-colors cursor-pointer", children: ["Resend OTP to ", maskEmail(selectedUser.email)] })) })), generatedOtp && !locked && (_jsxs("div", { className: "p-3 bg-amber-50 border border-amber-200 rounded-xl", children: [_jsxs("p", { className: "text-amber-800 text-xs font-bold flex items-center gap-1.5", children: [_jsx(Info, { size: 12 }), "Demo Mode: Your OTP is", ' ', _jsx("span", { className: "font-mono bg-amber-100 px-1.5 py-0.5 rounded", children: generatedOtp })] }), _jsx("p", { className: "text-amber-600 text-[9px] mt-1", children: "In production, this would only be sent to the registered email." })] }))] })] }))] }) })] }));
}
