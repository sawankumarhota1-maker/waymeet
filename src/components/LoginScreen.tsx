import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Building2, User, Lock, Eye, EyeOff } from 'lucide-react';

export const LoginScreen: React.FC = () => {
  const { login } = useApp();
  const navigate = useNavigate();
  
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!employeeId || !password) {
      setError("Please enter both Employee ID and password.");
      return;
    }
    
    setLoading(true);
    setError('');
    
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    if (login(employeeId, password)) {
      toast.success("Welcome back, Rajesh Kumar!");
      navigate('/');
    } else {
      setError("Invalid credentials. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Left panel: Visual statistics (hidden on mobile/tablet) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-blue-600 to-blue-800">
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-64 rounded-full bg-white/5 blur-2xl"></div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center p-12 z-10">
          <div className="w-full max-w-md backdrop-blur-md bg-white/10 rounded-3xl border border-white/20 shadow-2xl p-8 mb-8">
            <div className="w-full h-48 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-6 overflow-hidden relative">
              <div className="absolute inset-0 flex items-end justify-center pb-4">
                <div className="w-40 h-8 bg-white/30 rounded-lg shadow-lg"></div>
              </div>
              <div className="absolute top-6 left-1/2 -translate-x-1/2 flex gap-6">
                {[0, 1, 2].map((m) => (
                  <div key={m} className="w-8 h-6 bg-white/25 rounded-t-full"></div>
                ))}
              </div>
              <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-6">
                {[0, 1, 2].map((m) => (
                  <div key={m} className="w-8 h-6 bg-white/25 rounded-b-full"></div>
                ))}
              </div>
              <div className="absolute top-4 right-4 w-16 h-10 bg-blue-300/40 rounded border border-white/30"></div>
            </div>
            
            <h3 className="text-white/90 text-xl font-semibold mb-2">Smart Meeting Rooms</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Book, manage, and track all your meeting rooms in one place. Streamline your workspace collaboration.
            </p>
            
            <div className="grid grid-cols-3 gap-3 mt-6">
              {[
                { label: "Rooms", value: "10" },
                { label: "Floors", value: "5" },
                { label: "Capacity", value: "213" }
              ].map((m) => (
                <div key={m.label} className="text-center p-3 rounded-xl bg-white/10">
                  <div className="text-white text-xl font-bold">{m.value}</div>
                  <div className="text-white/60 text-xs">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          <p className="text-white/40 text-xs text-center">Enterprise Meeting Room Management System</p>
        </div>
      </div>
      
      {/* Right panel: Login credentials form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo and company info */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-[#2563EB] flex items-center justify-center shadow-lg">
              <Building2 className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-gray-900" style={{ fontSize: "20px", fontWeight: 700, lineHeight: "1.2" }}>NALCO</h1>
              <p className="text-gray-500 text-xs">Meeting Room System</p>
            </div>
          </div>
          
          <div className="mb-8">
            <h2 className="text-gray-900 mb-1" style={{ fontSize: "28px", fontWeight: 700, lineHeight: "1.2" }}>Welcome back</h2>
            <p className="text-gray-500 text-sm">Sign in with your employee credentials</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Employee ID */}
            <div className="space-y-2">
              <label className="text-sm text-gray-700 font-medium block">Employee ID</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input
                  type="text"
                  placeholder="e.g. E001"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  className="w-full pl-10 pr-4 h-11 rounded-lg border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/20 transition-all pl-10"
                />
              </div>
            </div>
            
            {/* Password */}
            <div className="space-y-2">
              <label className="text-sm text-gray-700 font-medium block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 h-11 rounded-lg border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            
            {/* Remember Me and Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-[#2563EB] focus:ring-[#2563EB]/20 accent-[#2563EB]"
                />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <button type="button" className="text-sm text-[#2563EB] hover:underline focus:outline-none">
                Forgot password?
              </button>
            </div>
            
            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-100 text-red-600 text-sm">
                {error}
              </div>
            )}
            
            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-[#2563EB] hover:bg-blue-700 text-white rounded-lg font-medium transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
          
          {/* Demo Credentials */}
          <div className="mt-6 p-4 rounded-xl bg-blue-50 border border-blue-100">
            <p className="text-xs text-blue-600 font-medium mb-1">Demo Credentials</p>
            <p className="text-xs text-blue-500">
              Employee ID: <strong>E001</strong> &nbsp;|&nbsp; Password: <strong>any</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
