import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { INITIAL_REPORTS } from '../data/mockData';
import { ChartColumn, TrendingUp, Clock, AlertTriangle } from 'lucide-react';

const chartColors = ["#2563EB", "#3B82F6", "#60A5FA", "#93C5FD", "#BFDBFE", "#DBEAFE"];

export const Reports: React.FC = () => {
  const kpiCards = [
    { label: "Total Bookings", value: 814, sub: "+12% from last month", icon: ChartColumn, color: "#2563EB", bg: "#EFF6FF" },
    { label: "Avg Occupancy", value: "67%", sub: "Across all rooms", icon: TrendingUp, color: "#10B981", bg: "#ECFDF5" },
    { label: "Cancelled", value: 71, sub: "8.7% cancellation rate", icon: AlertTriangle, color: "#EF4444", bg: "#FEF2F2" },
    { label: "Utilization Rate", value: "73%", sub: "Peak hours: 10AM-12PM", icon: Clock, color: "#8B5CF6", bg: "#F5F3FF" }
  ];

  return (
    <div className="p-6 max-w-screen-xl mx-auto">
      <div className="mb-6">
        <h1 className="text-gray-900 mb-1" style={{ fontSize: "22px", fontWeight: 700 }}>Reports & Analytics</h1>
        <p className="text-gray-500 text-sm">Meeting room usage insights and trends</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {kpiCards.map((card) => (
          <div key={card.label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: card.bg }}
              >
                <card.icon size={20} style={{ color: card.color }} />
              </div>
            </div>
            <div className="text-gray-900 mb-0.5 font-bold" style={{ fontSize: "28px", lineHeight: 1 }}>{card.value}</div>
            <div className="text-gray-700 font-semibold text-sm mb-1">{card.label}</div>
            <div className="text-gray-400 text-xs">{card.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Monthly Booking Trends */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-gray-900 font-semibold mb-1" style={{ fontSize: "15px" }}>Monthly Booking Trends</h3>
          <p className="text-gray-400 text-xs mb-4">Bookings vs cancellations per month</p>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={INITIAL_REPORTS.monthlyTrends} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #E5E7EB", fontSize: "12px" }} />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Line type="monotone" dataKey="bookings" stroke="#2563EB" strokeWidth={2.5} dot={{ fill: "#2563EB", r: 3 }} name="Bookings" />
                <Line type="monotone" dataKey="cancelled" stroke="#EF4444" strokeWidth={2} dot={{ fill: "#EF4444", r: 3 }} strokeDasharray="4 2" name="Cancelled" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Most Booked Rooms */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-gray-900 font-semibold mb-1" style={{ fontSize: "15px" }}>Most Booked Rooms</h3>
          <p className="text-gray-400 text-xs mb-4">Top rooms by total booking count</p>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={INITIAL_REPORTS.mostBookedRooms} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="room" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #E5E7EB", fontSize: "12px" }} />
                <Bar dataKey="bookings" fill="#2563EB" radius={[6, 6, 0, 0]} name="Bookings" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Peak Booking Hours */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-gray-900 font-semibold mb-1" style={{ fontSize: "15px" }}>Peak Booking Hours</h3>
          <p className="text-gray-400 text-xs mb-4">Number of bookings per time slot</p>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={INITIAL_REPORTS.peakHours} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="hour" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #E5E7EB", fontSize: "12px" }} />
                <Bar dataKey="bookings" radius={[6, 6, 0, 0]} name="Bookings">
                  {INITIAL_REPORTS.peakHours.map((entry, idx) => (
                    <Cell 
                      key={idx} 
                      fill={entry.bookings >= 20 ? "#2563EB" : entry.bookings >= 15 ? "#60A5FA" : "#BFDBFE"} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department wise Usage */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-gray-900 font-semibold mb-1" style={{ fontSize: "15px" }}>Department-wise Usage</h3>
          <p className="text-gray-400 text-xs mb-4">Booking distribution by department</p>
          <div className="flex items-center gap-6">
            <div className="w-1/2 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={INITIAL_REPORTS.departmentUsage}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    dataKey="bookings"
                    nameKey="dept"
                  >
                    {INITIAL_REPORTS.departmentUsage.map((entry, idx) => (
                      <Cell key={idx} fill={chartColors[idx % chartColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #E5E7EB", fontSize: "12px" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-2">
              {INITIAL_REPORTS.departmentUsage.map((deptData, idx) => (
                <div key={deptData.dept} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: chartColors[idx % chartColors.length] }}></div>
                  <span className="text-gray-600 text-xs flex-1 truncate">{deptData.dept}</span>
                  <span className="text-gray-900 font-semibold text-xs">{deptData.bookings}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Room Utilization Rate (utilizes progress bars instead of recharts) */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 xl:col-span-2">
          <h3 className="text-gray-900 font-semibold mb-1" style={{ fontSize: "15px" }}>Room Utilization Rate</h3>
          <p className="text-gray-400 text-xs mb-4">Percentage of time each room is in use</p>
          <div className="space-y-3">
            {INITIAL_REPORTS.roomUtilization.map((util, idx) => (
              <div key={util.name} className="flex items-center gap-3">
                <span className="text-gray-600 text-sm w-36 flex-shrink-0 truncate">{util.name}</span>
                <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all" 
                    style={{ 
                      width: `${util.value}%`, 
                      backgroundColor: chartColors[idx % chartColors.length] 
                    }}
                  ></div>
                </div>
                <span className="text-gray-900 font-semibold text-sm w-10 text-right">{util.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
