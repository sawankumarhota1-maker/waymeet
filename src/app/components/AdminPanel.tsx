import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';
import { Building2, Users, CalendarDays, Monitor, Shield, Calendar, Plus, Pencil, Trash2, Search, PlusSquare, List, AlertCircle, X, Check, ShieldAlert } from 'lucide-react';

export function AdminPanel() {
  const { 
    bookings, 
    rooms, 
    users, 
    registrationRequests, 
    approveAccessRequest, 
    rejectAccessRequest, 
    setUsers, 
    auditLogs, 
    changeUserRole, 
    runRBACSecurityTests 
  } = useApp();

  const [tab, setTab] = useState('rooms');
  const [search, setSearch] = useState('');
  const [testResults, setTestResults] = useState<any[]>([]);

  // Modal for directly adding a user
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserDept, setNewUserDept] = useState('Engineering');
  const [newUserRole, setNewUserRole] = useState('Employee');
  const [newUserError, setNewUserError] = useState('');

  const handleAdminAction = (action: string, entity: string) => {
    if (action === 'delete') {
      toast.error(`${entity} deleted.`);
    } else {
      toast.success(`${entity} processed.`);
    }
  };

  const handleDirectAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    setNewUserError('');
    if (!newUserName.trim() || !newUserEmail.trim()) {
      setNewUserError('Please fill in all fields.');
      return;
    }
    const emailLower = newUserEmail.toLowerCase().trim();
    if (!emailLower.endsWith('@nalco.co.in') && !emailLower.endsWith('@nalco.in')) {
      setNewUserError('Invalid email domain. Must be @nalco.co.in or @nalco.in');
      return;
    }
    if (users.some((u) => u.email.toLowerCase() === emailLower)) {
      setNewUserError('An account with this email already exists.');
      return;
    }

    const nextId = 'E' + String(100 + users.length + 1);
    const newUser = {
      id: nextId,
      name: newUserName.trim(),
      department: newUserDept,
      email: newUserEmail.trim(),
      role: newUserRole,
      status: 'Active',
    };

    setUsers((prev) => [...prev, newUser]);
    toast.success(`User created successfully! ID: ${nextId}`);

    setNewUserName('');
    setNewUserEmail('');
    setNewUserDept('Engineering');
    setNewUserRole('Employee');
    setShowAddUserModal(false);
  };

  const filteredEmps = users.filter((u) => {
    if (search) {
      const q = search.toLowerCase();
      return (
        u.name.toLowerCase().includes(q) ||
        u.department.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="p-6 max-w-screen-xl mx-auto space-y-6 animate-route-enter">
      <div className="mb-4">
        <h1 className="text-gray-900 text-2xl font-bold">Admin Panel</h1>
        <p className="text-gray-500 text-sm">System administration controls.</p>
      </div>

      <div className="flex gap-6">
        <aside className="w-48 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 p-3 space-y-1 shadow-sm">
            {[
              { id: 'rooms', label: 'Rooms', icon: Building2 },
              { id: 'employees', label: 'Employees', icon: Users },
              { id: 'requests', label: 'Access Requests', icon: PlusSquare, badge: registrationRequests.length },
              { id: 'bookings', label: 'Bookings', icon: CalendarDays },
              { id: 'facilities', label: 'Facilities', icon: Monitor },
              { id: 'permissions', label: 'Permissions', icon: Shield },
              { id: 'logs', label: 'Audit Logs', icon: List },
              { id: 'tests', label: 'Security Tests', icon: AlertCircle },
            ].map((t) => {
              const IconComp = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setTab(t.id);
                    setSearch('');
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                    tab === t.id ? 'bg-[#e11d48] text-white shadow' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <IconComp size={15} />
                    <span>{t.label}</span>
                  </div>
                  {t.badge && t.badge > 0 ? (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[9px] font-extrabold ${
                        tab === t.id ? 'bg-white text-[#e11d48]' : 'bg-red-500 text-white'
                      }`}
                    >
                      {t.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </aside>

        <div className="flex-1">
          {tab === 'rooms' && (
            <div className="bg-white rounded-2xl border shadow-sm">
              <div className="flex justify-between items-center p-5 border-b">
                <h2 className="text-gray-900 font-bold text-base">Rooms ({rooms.length})</h2>
                <button
                  onClick={() => handleAdminAction('add', 'New Room')}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#e11d48] text-white rounded-xl text-sm font-semibold hover:bg-rose-700 shadow shadow-rose-100"
                >
                  <Plus size={14} /> Add Room
                </button>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-gray-50/50">
                    {['Name', 'Floor', 'Capacity', 'Status', 'Actions'].map((th) => (
                      <th key={th} className="text-left px-4 py-3 text-gray-400 font-semibold">
                        {th}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rooms.map((r: any) => (
                    <tr key={r.id} className="border-b last:border-0 hover:bg-gray-50/10">
                      <td className="px-4 py-3 font-semibold text-gray-800">{r.name}</td>
                      <td className="px-4 py-3 text-gray-600">{r.floor}</td>
                      <td className="px-4 py-3 text-gray-600">{r.capacity}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                            r.status === 'available'
                              ? 'bg-emerald-50 text-emerald-600'
                              : 'bg-red-50 text-red-500'
                          }`}
                        >
                          {r.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 flex gap-2">
                        <button
                          onClick={() => handleAdminAction('edit', r.name)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => handleAdminAction('delete', r.name)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'employees' && (
            <div className="bg-white rounded-2xl border shadow-sm">
              <div className="flex justify-between items-center p-5 border-b gap-3 flex-wrap">
                <h2 className="text-gray-900 font-bold text-base">Employees ({users.length})</h2>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="h-8 px-3 rounded-lg border bg-gray-50 text-sm focus:outline-none"
                  />
                  <button
                    onClick={() => setShowAddUserModal(true)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-[#e11d48] text-white rounded-lg text-sm font-semibold hover:bg-rose-700"
                  >
                    <Plus size={14} /> Add
                  </button>
                </div>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-gray-50/50">
                    {['ID', 'Name', 'Department', 'Role / Authority', 'Actions'].map((th) => (
                      <th key={th} className="text-left px-4 py-3 text-gray-400 font-semibold">
                        {th}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredEmps.map((u) => (
                    <tr key={u.id} className="border-b last:border-0 hover:bg-gray-50/10">
                      <td className="px-4 py-3 font-mono text-gray-600">{u.id}</td>
                      <td className="px-4 py-3 font-bold text-gray-900">{u.name}</td>
                      <td className="px-4 py-3 text-gray-600">{u.department}</td>
                      <td className="px-4 py-3 text-gray-600">
                        <select
                          value={u.role}
                          onChange={(e) => {
                            try {
                              changeUserRole(u.id, e.target.value);
                            } catch (err) {
                              console.error(err);
                            }
                          }}
                          className="px-2 py-1 rounded-lg border bg-gray-50 focus:outline-none text-xs font-bold text-gray-700"
                        >
                          <option value="Employee">Employee</option>
                          <option value="Manager">Manager</option>
                          <option value="Admin">Admin</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 flex gap-2">
                        <button
                          onClick={() => handleAdminAction('edit', u.name)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => handleAdminAction('delete', u.name)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'requests' && (
            <div className="bg-white rounded-2xl border shadow-sm">
              <div className="flex justify-between items-center p-5 border-b">
                <h2 className="text-gray-900 font-bold text-base">Pending Access Requests ({registrationRequests.length})</h2>
              </div>
              {registrationRequests.length === 0 ? (
                <div className="p-8 text-center text-gray-400 font-medium">No pending registration requests.</div>
              ) : (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-gray-50/50">
                      {['Name', 'Email', 'Department', 'Role', 'Actions'].map((th) => (
                        <th key={th} className="text-left px-4 py-3 text-gray-400 font-semibold">
                          {th}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {registrationRequests.map((r: any) => (
                      <tr key={r.id} className="border-b last:border-0 hover:bg-gray-50/10">
                        <td className="px-4 py-3 font-bold text-gray-900">{r.name}</td>
                        <td className="px-4 py-3 text-gray-600">{r.email}</td>
                        <td className="px-4 py-3 text-gray-600">{r.department}</td>
                        <td className="px-4 py-3 text-gray-600">
                          <span
                            className={`px-2.5 py-0.5 rounded text-[9px] font-extrabold border ${
                              r.role === 'Manager'
                                ? 'bg-amber-50 text-amber-700 border-amber-100'
                                : 'bg-sky-50 text-sky-700 border-sky-100'
                            }`}
                          >
                            {r.role}
                          </span>
                        </td>
                        <td className="px-4 py-3 flex gap-2">
                          <button
                            onClick={() => approveAccessRequest(r.id)}
                            className="px-2.5 py-1 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-xs font-semibold shadow shadow-emerald-100 transition-colors"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => rejectAccessRequest(r.id)}
                            className="px-2.5 py-1 bg-red-500 hover:bg-red-600 text-white rounded-lg text-xs font-semibold shadow shadow-red-100 transition-colors"
                          >
                            Reject
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {tab === 'bookings' && (
            <div className="bg-white rounded-2xl border shadow-sm">
              <div className="flex justify-between items-center p-5 border-b">
                <h2 className="text-gray-900 font-bold text-base">Bookings ({bookings.length})</h2>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-gray-50/50">
                    {['ID', 'Title', 'Room', 'Date', 'Status'].map((th) => (
                      <th key={th} className="text-left px-4 py-3 text-gray-400 font-semibold">
                        {th}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id} className="border-b last:border-0">
                      <td className="px-4 py-3 font-mono">{b.id}</td>
                      <td className="px-4 py-3 font-semibold text-gray-800">{b.title}</td>
                      <td className="px-4 py-3 text-gray-600">{b.roomName}</td>
                      <td className="px-4 py-3 text-gray-500">{b.date}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            b.status === 'confirmed' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'facilities' && (
            <div className="bg-white rounded-2xl border shadow-sm">
              <div className="flex justify-between items-center p-5 border-b">
                <h2 className="text-gray-900 font-bold text-base">Facilities</h2>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-gray-50/50">
                    {['Name', 'Type', 'Count', 'Status'].map((th) => (
                      <th key={th} className="text-left px-4 py-3 text-gray-400 font-semibold">
                        {th}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: 'FAC-001', name: 'Dell Web VC System', type: 'Video Conference', count: 3, status: 'Active' },
                    { id: 'FAC-002', name: 'Epson HD Projector', type: 'Projector', count: 4, status: 'Active' },
                    { id: 'FAC-003', name: 'Samsung 65in Smart TV', type: 'TV Screen', count: 5, status: 'Active' },
                    { id: 'FAC-004', name: 'Daikin AC Unit', type: 'Air Conditioning', count: 12, status: 'Active' }
                  ].map((f) => (
                    <tr key={f.id} className="border-b last:border-0">
                      <td className="px-4 py-3 font-bold text-gray-950">{f.name}</td>
                      <td className="px-4 py-3 text-gray-600">{f.type}</td>
                      <td className="px-4 py-3 text-gray-600">{f.count}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded text-xs font-semibold">
                          {f.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'permissions' && (
            <div className="bg-white rounded-2xl border shadow-sm">
              <div className="flex justify-between items-center p-5 border-b">
                <h2 className="text-gray-900 font-bold text-base">Permissions matrix</h2>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-gray-50/50">
                    {['Role', 'Book Rooms', 'Cancel Bookings', 'Admin Controls', 'Reports'].map((th) => (
                      <th key={th} className="text-left px-4 py-3 text-gray-400 font-semibold">
                        {th}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { role: 'Admin', canBook: true, canCancel: true, canManage: true, canViewReports: true },
                    { role: 'Manager', canBook: true, canCancel: true, canManage: false, canViewReports: true },
                    { role: 'Employee', canBook: true, canCancel: true, canManage: false, canViewReports: false }
                  ].map((p) => (
                    <tr key={p.role} className="border-b last:border-0">
                      <td className="px-4 py-3 font-bold text-gray-950">{p.role}</td>
                      <td className="px-4 py-3">{p.canBook ? '✅ Yes' : '❌ No'}</td>
                      <td className="px-4 py-3">{p.canCancel ? '✅ Yes' : '❌ No'}</td>
                      <td className="px-4 py-3">{p.canManage ? '✅ Yes' : '❌ No'}</td>
                      <td className="px-4 py-3">{p.canViewReports ? '✅ Yes' : '❌ No'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'logs' && (
            <div className="bg-white rounded-2xl border shadow-sm">
              <div className="flex justify-between items-center p-5 border-b">
                <h2 className="text-gray-900 font-bold text-base">Security Audit Logs ({auditLogs.length})</h2>
              </div>
              <div className="p-4 overflow-y-auto max-h-[450px]">
                <div className="space-y-3">
                  {[...auditLogs].reverse().map((log) => (
                    <div key={log.id} className="p-3 bg-gray-50 border rounded-xl flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-200 flex items-center justify-center flex-shrink-0 text-gray-600">
                        <Shield size={14} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-gray-800 text-sm font-semibold">{log.action}</p>
                        <p className="text-gray-400 text-[10px] mt-1">
                          Actor:{' '}
                          <span className="font-bold text-gray-600">
                            {log.actorName} ({log.actorId})
                          </span>{' '}
                          · Target: <span className="font-mono">{log.targetId}</span> ·{' '}
                          {new Date(log.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'tests' && (
            <div className="bg-white rounded-2xl border shadow-sm p-6 space-y-6">
              <div className="flex justify-between items-center pb-4 border-b">
                <div>
                  <h2 className="text-gray-900 font-bold text-base">RBAC Security Verification Suite</h2>
                  <p className="text-gray-400 text-xs mt-0.5">Automated penetration testing of role access controls.</p>
                </div>
                <button
                  onClick={() => {
                    const res = runRBACSecurityTests();
                    setTestResults(res);
                    toast.success('Security verification complete.');
                  }}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow"
                >
                  Run Verification Suite
                </button>
              </div>

              {testResults.length === 0 ? (
                <div className="text-center py-8 text-gray-400 font-medium">
                  Click "Run Verification Suite" to start security audits.
                </div>
              ) : (
                <div className="space-y-4">
                  {testResults.map((r, i) => (
                    <div
                      key={i}
                      className={`p-4 rounded-xl border flex items-start gap-3.5 ${
                        r.passed ? 'bg-emerald-50/55 border-emerald-100' : 'bg-red-50/55 border-red-100'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white ${
                          r.passed ? 'bg-emerald-500' : 'bg-red-500'
                        }`}
                      >
                        {r.passed ? <Check size={16} /> : <ShieldAlert size={16} />}
                      </div>
                      <div>
                        <p className="text-gray-900 font-bold text-sm">{r.name}</p>
                        <p className="text-gray-600 text-xs mt-0.5">{r.detail}</p>
                        <span
                          className={`inline-block mt-2 px-2 py-0.5 text-[8px] font-extrabold rounded border uppercase ${
                            r.passed
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                              : 'bg-red-100 text-red-800 border-red-200'
                          }`}
                        >
                          {r.passed ? 'Passed / Secure' : 'Vulnerable'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Add User Modal */}
      {showAddUserModal && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          style={{ animation: 'routeEnter 0.2s ease' }}
        >
          <div className="bg-white rounded-2xl border border-gray-100 p-6 w-full max-w-md shadow-2xl relative">
            <button
              onClick={() => setShowAddUserModal(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-700 cursor-pointer"
            >
              <X size={18} />
            </button>
            <h3 className="text-gray-900 text-lg font-bold mb-4">Add New Employee Profile</h3>

            <form onSubmit={handleDirectAddUser} className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700 block">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Subhash Patra"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  className="w-full px-4 h-11 rounded-xl border border-gray-200 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700 block">Corporate Email</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. subhash@nalco.in"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  className="w-full px-4 h-11 rounded-xl border border-gray-200 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-700 block">Department</label>
                  <select
                    value={newUserDept}
                    onChange={(e) => setNewUserDept(e.target.value)}
                    className="w-full px-3 h-11 rounded-xl border border-gray-200 focus:outline-none bg-white"
                  >
                    {['Engineering', 'HR', 'IT', 'Finance', 'Product', 'Sales'].map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-700 block">System Role</label>
                  <select
                    value={newUserRole}
                    onChange={(e) => setNewUserRole(e.target.value)}
                    className="w-full px-3 h-11 rounded-xl border border-gray-200 focus:outline-none bg-white"
                  >
                    <option value="Employee">Employee (Book Rooms)</option>
                    <option value="Manager">Manager (Approve Bookings)</option>
                    <option value="Admin">Admin (Full System Access)</option>
                  </select>
                </div>
              </div>

              {newUserError && <p className="text-red-500 text-xs font-semibold">{newUserError}</p>}

              <button
                type="submit"
                className="w-full h-11 bg-[#e11d48] hover:bg-rose-700 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow cursor-pointer"
              >
                <PlusSquare size={16} />
                <span>Create Profile</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
