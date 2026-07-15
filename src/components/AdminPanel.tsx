import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';
import { Building2, Users, CalendarDays, Monitor, Layers, Shield, Calendar, Search, Plus, Pencil, Trash2 } from 'lucide-react';
import { INITIAL_USERS } from '../data/mockData';

const adminTabs = [
  { id: "rooms", label: "Rooms", icon: Building2 },
  { id: "employees", label: "Employees", icon: Users },
  { id: "bookings", label: "Bookings", icon: CalendarDays },
  { id: "facilities", label: "Facilities", icon: Monitor },
  { id: "floors", label: "Floors", icon: Layers },
  { id: "permissions", label: "Permissions", icon: Shield },
  { id: "holidays", label: "Holidays", icon: Calendar }
];

const holidaysList = [
  { date: "2026-08-15", name: "Independence Day", type: "National" },
  { date: "2026-10-02", name: "Gandhi Jayanti", type: "National" },
  { date: "2026-10-20", name: "Dussehra", type: "Regional" },
  { date: "2026-11-12", name: "Diwali", type: "National" },
  { date: "2026-12-25", name: "Christmas", type: "National" }
];

const mockFacilities = [
  { id: "F001", name: "Projector", type: "AV Equipment", count: 7, status: "Active" },
  { id: "F002", name: "TV Screen", type: "AV Equipment", count: 10, status: "Active" },
  { id: "F003", name: "Whiteboard", type: "Writing", count: 8, status: "Active" },
  { id: "F004", name: "Video Conference", type: "Communication", count: 4, status: "Active" },
  { id: "F005", name: "Air Conditioning", type: "Environment", count: 10, status: "Active" },
  { id: "F006", name: "Laser Pointer", type: "Accessory", count: 3, status: "Maintenance" }
];

const mockPermissions = [
  { role: "Admin", canBook: true, canCancel: true, canManage: true, canViewReports: true, canManageUsers: true },
  { role: "Manager", canBook: true, canCancel: true, canManage: false, canViewReports: true, canManageUsers: false },
  { role: "Employee", canBook: true, canCancel: true, canManage: false, canViewReports: false, canManageUsers: false },
  { role: "Guest", canBook: false, canCancel: false, canManage: false, canViewReports: false, canManageUsers: false }
];

export const AdminPanel: React.FC = () => {
  const { bookings, rooms } = useApp();
  const [activeTab, setActiveTab] = useState("rooms");
  const [searchVal, setSearchVal] = useState("");

  const handleAction = (action: string, entity: string) => {
    if (action === "delete") {
      toast.error(`${entity} deleted.`);
    } else if (action === "edit") {
      toast(`Editing ${entity}...`);
    } else if (action === "add") {
      toast.success(`${entity} added successfully.`);
    }
  };

  const filteredEmployees = INITIAL_USERS.filter((user) => {
    if (searchVal) {
      const q = searchVal.toLowerCase();
      return (
        user.name.toLowerCase().includes(q) ||
        user.department.toLowerCase().includes(q) ||
        user.email.toLowerCase().includes(q) ||
        user.id.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="p-6 max-w-screen-xl mx-auto">
      <div className="mb-6">
        <h1 className="text-gray-900 mb-1" style={{ fontSize: "22px", fontWeight: 700 }}>Admin Panel</h1>
        <p className="text-gray-500 text-sm">Manage rooms, employees, bookings, and system settings.</p>
      </div>

      <div className="flex gap-6">
        {/* Tab Sidebar */}
        <aside className="w-48 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 sticky top-24 space-y-1">
            {adminTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSearchVal("");
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-colors text-sm font-medium ${
                  activeTab === tab.id 
                    ? "bg-[#2563EB] text-white shadow" 
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>
        </aside>

        {/* Tab Content Panel */}
        <div className="flex-1">
          {/* Rooms Tab */}
          {activeTab === "rooms" && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <h2 className="text-gray-900 font-semibold text-base">All Rooms ({rooms.length})</h2>
                <button
                  onClick={() => handleAction("add", "New Room")}
                  className="flex items-center gap-2 px-3 py-2 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  <Plus size={15} />
                  Add Room
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-50 bg-gray-50/50">
                      {["Room Name", "Floor", "Capacity", "Facilities", "Status", "Actions"].map((th) => (
                        <th 
                          key={th}
                          className="text-left px-4 py-3 text-gray-400 font-semibold"
                          style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.04em" }}
                        >
                          {th}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {rooms.map((room) => (
                      <tr key={room.id} className="hover:bg-gray-50/30">
                        <td className="px-4 py-3 text-gray-900 font-semibold">{room.name}</td>
                        <td className="px-4 py-3 text-gray-600">{room.floor}</td>
                        <td className="px-4 py-3 text-gray-600">{room.capacity}</td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-1">
                            {room.facilities.slice(0, 3).map((f) => (
                              <span key={f} className="px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded text-xs">
                                {f}
                              </span>
                            ))}
                            {room.facilities.length > 3 && (
                              <span className="text-gray-400 text-xs self-center">
                                +{room.facilities.length - 3}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                            room.status === "available" 
                              ? "bg-emerald-50 text-emerald-600" 
                              : room.status === "occupied" 
                                ? "bg-red-50 text-red-500" 
                                : "bg-yellow-50 text-yellow-600"
                          }`}>
                            {room.status.charAt(0).toUpperCase() + room.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1.5">
                            <button onClick={() => handleAction("edit", room.name)} className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600">
                              <Pencil size={13} />
                            </button>
                            <button onClick={() => handleAction("delete", room.name)} className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center text-gray-400 hover:text-red-500">
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Employees Tab */}
          {activeTab === "employees" && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between p-5 border-b border-gray-100 flex-wrap gap-3">
                <h2 className="text-gray-900 font-semibold text-base">Employees ({INITIAL_USERS.length})</h2>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={13} />
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchVal}
                      onChange={(e) => setSearchVal(e.target.value)}
                      className="h-8 pl-8 pr-3 rounded-lg bg-gray-50 border border-gray-100 text-sm focus:outline-none focus:border-[#2563EB] text-gray-900"
                    />
                  </div>
                  <button
                    onClick={() => handleAction("add", "New Employee")}
                    className="flex items-center gap-1.5 px-3 py-1 bg-[#2563EB] text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    <Plus size={14} />
                    Add
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-50 bg-gray-50/50">
                      {["Employee ID", "Name", "Department", "Email", "Role", "Status", "Actions"].map((th) => (
                        <th key={th} className="text-left px-4 py-3 text-gray-400 font-semibold" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                          {th}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredEmployees.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50/30">
                        <td className="px-4 py-3 font-mono text-gray-700">{user.id}</td>
                        <td className="px-4 py-3 font-semibold text-gray-900">{user.name}</td>
                        <td className="px-4 py-3 text-gray-600">{user.department}</td>
                        <td className="px-4 py-3 text-gray-500">{user.email}</td>
                        <td className="px-4 py-3 text-gray-600">{user.role}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                            user.status === "Active" ? "bg-emerald-50 text-emerald-600" : "bg-gray-100 text-gray-500"
                          }`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1.5">
                            <button onClick={() => handleAction("edit", user.name)} className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600">
                              <Pencil size={13} />
                            </button>
                            <button onClick={() => handleAction("delete", user.name)} className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center text-gray-400 hover:text-red-500">
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Bookings Tab */}
          {activeTab === "bookings" && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <h2 className="text-gray-900 font-semibold text-base">Bookings ({bookings.length})</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-50 bg-gray-50/50">
                      {["ID", "Title", "Room", "Organizer", "Date & Time", "Status", "Actions"].map((th) => (
                        <th key={th} className="text-left px-4 py-3 text-gray-400 font-semibold" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                          {th}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {bookings.map((b) => (
                      <tr key={b.id} className="hover:bg-gray-50/30">
                        <td className="px-4 py-3 font-mono text-gray-600">{b.id}</td>
                        <td className="px-4 py-3 font-semibold text-gray-900">{b.title}</td>
                        <td className="px-4 py-3 text-gray-600">{b.roomName}</td>
                        <td className="px-4 py-3 text-gray-700">{b.organizer}</td>
                        <td className="px-4 py-3 text-gray-500">{b.date} · {b.startTime} - {b.endTime}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                            b.status === "confirmed" 
                              ? "bg-emerald-50 text-emerald-600" 
                              : b.status === "pending" 
                                ? "bg-yellow-50 text-yellow-600" 
                                : "bg-red-50 text-red-500"
                          }`}>
                            {b.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <button 
                            onClick={() => handleAction("delete", `Booking ${b.id}`)}
                            className="text-red-500 hover:text-red-700 font-medium text-xs hover:underline"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Facilities Tab */}
          {activeTab === "facilities" && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <h2 className="text-gray-900 font-semibold text-base">Facilities & Equipment</h2>
                <button
                  onClick={() => handleAction("add", "New Facility")}
                  className="flex items-center gap-2 px-3 py-2 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  <Plus size={15} />
                  Add Facility
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-50 bg-gray-50/50">
                      {["Facility ID", "Name", "Type", "Total Count", "Status", "Actions"].map((th) => (
                        <th key={th} className="text-left px-4 py-3 text-gray-400 font-semibold" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                          {th}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {mockFacilities.map((f) => (
                      <tr key={f.id} className="hover:bg-gray-50/30">
                        <td className="px-4 py-3 font-mono text-gray-600">{f.id}</td>
                        <td className="px-4 py-3 font-semibold text-gray-900">{f.name}</td>
                        <td className="px-4 py-3 text-gray-600">{f.type}</td>
                        <td className="px-4 py-3 text-gray-600">{f.count}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                            f.status === "Active" ? "bg-emerald-50 text-emerald-600" : "bg-yellow-50 text-yellow-600"
                          }`}>
                            {f.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1.5">
                            <button onClick={() => handleAction("edit", f.name)} className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600">
                              <Pencil size={13} />
                            </button>
                            <button onClick={() => handleAction("delete", f.name)} className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center text-gray-400 hover:text-red-500">
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Floors Tab */}
          {activeTab === "floors" && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
              <h2 className="text-gray-900 font-semibold text-base border-b border-gray-100 pb-3">Floors & Layout Plan</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {["Floor 1", "Floor 2", "Floor 3", "Floor 4", "Floor 5"].map((floorName) => {
                  const floorRooms = rooms.filter((r) => r.floor === floorName);
                  return (
                    <div key={floorName} className="p-4 bg-gray-50 border border-gray-100 rounded-xl">
                      <h4 className="text-gray-800 font-bold text-sm mb-1">{floorName}</h4>
                      <p className="text-gray-500 text-xs">{floorRooms.length} Rooms configured</p>
                      <div className="mt-3 flex gap-1 flex-wrap">
                        {floorRooms.map((r) => (
                          <span key={r.id} className="px-1.5 py-0.5 bg-white text-gray-600 border border-gray-150 rounded text-2xs" style={{ fontSize: "10px" }}>
                            {r.name.split(" ")[0]}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Permissions Tab */}
          {activeTab === "permissions" && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <h2 className="text-gray-900 font-semibold text-base">Role-Based Access Control</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-gray-700">
                  <thead>
                    <tr className="border-b border-gray-50 bg-gray-50/50">
                      {["Role", "Book Rooms", "Cancel Bookings", "Manage System", "View Reports", "User Management"].map((th) => (
                        <th key={th} className="text-left px-4 py-3 text-gray-400 font-semibold" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                          {th}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {mockPermissions.map((perm) => (
                      <tr key={perm.role} className="hover:bg-gray-50/30">
                        <td className="px-4 py-3 font-semibold text-gray-900">{perm.role}</td>
                        <td className="px-4 py-3">{perm.canBook ? "✅ Yes" : "❌ No"}</td>
                        <td className="px-4 py-3">{perm.canCancel ? "✅ Yes" : "❌ No"}</td>
                        <td className="px-4 py-3">{perm.canManage ? "✅ Yes" : "❌ No"}</td>
                        <td className="px-4 py-3">{perm.canViewReports ? "✅ Yes" : "❌ No"}</td>
                        <td className="px-4 py-3">{perm.canManageUsers ? "✅ Yes" : "❌ No"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Holidays Tab */}
          {activeTab === "holidays" && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <h2 className="text-gray-900 font-semibold text-base">Public & Institutional Holidays</h2>
                <button
                  onClick={() => handleAction("add", "New Holiday")}
                  className="flex items-center gap-2 px-3 py-2 bg-[#2563EB] text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  <Plus size={15} />
                  Add Holiday
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-50 bg-gray-50/50">
                      {["Date", "Holiday Name", "Type", "Actions"].map((th) => (
                        <th key={th} className="text-left px-4 py-3 text-gray-400 font-semibold" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                          {th}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {holidaysList.map((h) => (
                      <tr key={h.date} className="hover:bg-gray-50/30">
                        <td className="px-4 py-3 font-mono text-gray-600">{h.date}</td>
                        <td className="px-4 py-3 font-semibold text-gray-900">{h.name}</td>
                        <td className="px-4 py-3 text-gray-600">{h.type}</td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1.5">
                            <button onClick={() => handleAction("edit", h.name)} className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600">
                              <Pencil size={13} />
                            </button>
                            <button onClick={() => handleAction("delete", h.name)} className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center text-gray-400 hover:text-red-500">
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
