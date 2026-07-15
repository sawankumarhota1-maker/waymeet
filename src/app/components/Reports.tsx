import { BarChart3, TrendingUp, AlertTriangle, Clock } from 'lucide-react';

const MONTHLY_TRENDS = [
  { month: 'Jan', bookings: 95, cancelled: 8 },
  { month: 'Feb', bookings: 110, cancelled: 12 },
  { month: 'Mar', bookings: 125, cancelled: 10 },
  { month: 'Apr', bookings: 118, cancelled: 15 },
  { month: 'May', bookings: 132, cancelled: 9 },
  { month: 'Jun', bookings: 145, cancelled: 11 },
  { month: 'Jul', bookings: 89, cancelled: 6 },
];

const MOST_BOOKED = [
  { name: 'Conference Room A', bookings: 45 },
  { name: 'Board Room', bookings: 38 },
  { name: 'Training Room', bookings: 32 },
  { name: 'Executive Suite', bookings: 28 },
  { name: 'Collaboration Space', bookings: 25 },
];

const ROOM_UTILIZATION = [
  { name: 'Conference Room A', value: 75 },
  { name: 'Board Room', value: 63 },
  { name: 'Training Room', value: 53 },
  { name: 'Executive Suite', value: 47 },
  { name: 'Collaboration Space', value: 40 },
];

const DEPT_USAGE = [
  { dept: 'Engineering', bookings: 42, color: 'border-blue-100 bg-primary-50/20 text-primary-700' },
  { dept: 'HR', bookings: 22, color: 'border-emerald-100 bg-emerald-50/20 text-emerald-700' },
  { dept: 'Operations', bookings: 35, color: 'border-purple-100 bg-purple-50/20 text-purple-700' },
  { dept: 'Finance', bookings: 28, color: 'border-yellow-100 bg-yellow-50/20 text-yellow-700' },
];

export function Reports() {
  const chartColors = ['#e11d48', '#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE'];

  const kpis = [
    { label: 'Total Bookings', value: '814', sub: '+12% from last month', icon: BarChart3, color: 'text-primary-600', bg: 'bg-primary-50' },
    { label: 'Avg Occupancy', value: '67%', sub: 'Across all rooms', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Cancelled', value: '71', sub: '8.7% cancellation rate', icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-50' },
    { label: 'Utilization Rate', value: '73%', sub: 'Peak: 10AM-12PM', icon: Clock, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="p-6 max-w-screen-xl mx-auto space-y-6">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
        <p className="text-gray-500 text-sm">Detailed overview of meeting room utilization rates and booking trends.</p>
      </div>

      {/* KPIs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="bg-white rounded-3xl border border-gray-150 p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${k.bg} ${k.color}`}>
                <Icon size={20} />
              </div>
              <div className="text-gray-950 text-3xl font-extrabold mb-1">{k.value}</div>
              <div className="text-gray-700 font-semibold text-sm mb-1">{k.label}</div>
              <div className="text-gray-400 text-xs">{k.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Monthly trends chart (pure SVG/HTML) */}
        <div className="bg-white rounded-3xl border border-gray-150 p-6 shadow-sm">
          <h3 className="text-gray-950 font-bold text-base mb-1">Monthly Booking Trends</h3>
          <p className="text-gray-400 text-xs mb-6">Bookings vs cancellations per month</p>
          <div className="h-64 flex items-end justify-between border-b border-gray-100 pb-2 pt-6 px-4">
            {MONTHLY_TRENDS.map((t, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full flex gap-1.5 items-end justify-center h-44">
                  {/* Bookings bar */}
                  <div
                    className="w-3.5 bg-primary-600 rounded-t-md hover:bg-primary-700 transition-all cursor-pointer relative group"
                    style={{ height: `${(t.bookings / 160) * 100}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-3xs font-semibold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10" style={{ fontSize: '9px' }}>
                      {t.bookings} bookings
                    </div>
                  </div>
                  {/* Cancelled bar */}
                  <div
                    className="w-3.5 bg-red-400 rounded-t-md hover:bg-red-500 transition-all cursor-pointer relative group"
                    style={{ height: `${(t.cancelled / 160) * 100}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-3xs font-semibold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10" style={{ fontSize: '9px' }}>
                      {t.cancelled} cancelled
                    </div>
                  </div>
                </div>
                <span className="text-gray-500 text-xs font-semibold">{t.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Most booked rooms */}
        <div className="bg-white rounded-3xl border border-gray-150 p-6 shadow-sm">
          <h3 className="text-gray-950 font-bold text-base mb-1">Most Booked Rooms</h3>
          <p className="text-gray-400 text-xs mb-6">Top rooms by total booking count</p>
          <div className="h-64 flex items-end justify-between border-b border-gray-100 pb-2 pt-6 px-4">
            {MOST_BOOKED.map((r, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full flex items-end justify-center h-44">
                  <div
                    className="w-6 bg-primary-600 rounded-t-md hover:bg-primary-700 transition-all cursor-pointer relative group"
                    style={{ height: `${(r.bookings / 50) * 100}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-3xs font-semibold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10" style={{ fontSize: '9px' }}>
                      {r.bookings} bookings
                    </div>
                  </div>
                </div>
                <span className="text-gray-500 text-3xs font-semibold text-center truncate max-w-[70px]" style={{ fontSize: '9px' }}>
                  {r.name.replace('Conference ', '')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Room utilization rates list */}
        <div className="bg-white rounded-3xl border border-gray-150 p-6 shadow-sm xl:col-span-2">
          <h3 className="text-gray-950 font-bold text-base mb-1">Room Utilization Rate</h3>
          <p className="text-gray-400 text-xs mb-6">Percentage of time each room is occupied</p>
          <div className="space-y-4">
            {ROOM_UTILIZATION.map((u, idx) => (
              <div key={u.name} className="flex items-center gap-4">
                <span className="text-gray-700 text-sm font-semibold w-40 flex-shrink-0 truncate">{u.name}</span>
                <div className="flex-1 h-3.5 bg-gray-100 rounded-full overflow-hidden border border-gray-100/50">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${u.value}%`, backgroundColor: chartColors[idx % chartColors.length] }}
                  />
                </div>
                <span className="text-gray-950 font-extrabold text-sm w-12 text-right">{u.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Department Usage statistics */}
        <div className="bg-white rounded-3xl border border-gray-150 p-6 shadow-sm xl:col-span-2">
          <h3 className="text-gray-950 font-bold text-base mb-1">Department Wise Utilization</h3>
          <p className="text-gray-400 text-xs mb-6">Distribution of bookings across business departments</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {DEPT_USAGE.map((d) => (
              <div key={d.dept} className={`p-4 rounded-2xl border text-center ${d.color}`}>
                <p className="text-3xs uppercase tracking-wider font-semibold" style={{ fontSize: '9px' }}>{d.dept}</p>
                <p className="text-2xl font-extrabold mt-1">{d.bookings}</p>
                <p className="text-2xs font-medium opacity-80 mt-0.5">bookings</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
