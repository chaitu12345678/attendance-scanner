import { useState } from 'react';
import { Plus, Search, Shield, Edit, Trash2, X, Eye, EyeOff } from 'lucide-react';
import { teamMembers, forums } from '../../data/mockData';

export default function AdminUsers() {
  const [showAdd, setShowAdd] = useState(false);
  const [filter, setFilter] = useState('all');

  const users = [
    { id: 1, name: 'Dr. Rajesh Kumar', email: 'rajesh.k@college.edu', role: 'Faculty Head', department: 'Computer Science', status: 'Active', lastLogin: '2026-06-28' },
    { id: 2, name: 'Dr. Meena Iyer', email: 'meena.i@college.edu', role: 'Faculty Head', department: 'Information Technology', status: 'Active', lastLogin: '2026-06-27' },
    { id: 3, name: 'Arjun Mehta', email: 'arjun.m@college.edu', role: 'Organizer', department: 'Computer Science', status: 'Active', lastLogin: '2026-06-28' },
    { id: 4, name: 'Priya Sharma', email: 'priya.s@college.edu', role: 'Organizer', department: 'Information Technology', status: 'Active', lastLogin: '2026-06-26' },
    { id: 5, name: 'Vikram Singh', email: 'vikram.s@college.edu', role: 'Organizer', department: 'Mechanical', status: 'Active', lastLogin: '2026-06-25' },
    { id: 6, name: 'Dr. Anita Sharma', email: 'anita.s@college.edu', role: 'Faculty Head', department: 'MBA', status: 'Inactive', lastLogin: '2026-05-15' },
    { id: 7, name: 'Rahul Verma', email: 'rahul.v@college.edu', role: 'Organizer', department: 'ECE', status: 'Active', lastLogin: '2026-06-28' },
    { id: 8, name: 'Sneha Patel', email: 'sneha.p@college.edu', role: 'Organizer', department: 'Computer Science', status: 'Active', lastLogin: '2026-06-27' },
  ];

  const roles = ['all', 'Faculty Head', 'Organizer'];
  const filtered = filter === 'all' ? users : users.filter(u => u.role === filter);

  const roleColors = { 'Faculty Head': 'badge-purple', 'Organizer': 'badge-info', 'Admin': 'badge-success' };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage user access, roles, and permissions</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary"><Plus size={16} /> Add User</button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center bg-white rounded-lg px-3 py-2 gap-2 border border-gray-100 flex-1">
          <Search size={16} className="text-gray-400" />
          <input type="text" placeholder="Search users..." className="bg-transparent outline-none text-sm flex-1 text-gray-700" />
        </div>
        <div className="flex gap-2">
          {roles.map(r => (
            <button
              key={r}
              onClick={() => setFilter(r)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === r ? 'gradient-bg text-white' : 'bg-white text-gray-600 border border-gray-100'
              }`}
            >
              {r === 'all' ? 'All' : r}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-3 text-gray-500 font-medium">User</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Role</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Department</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Status</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Last Login</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(user => (
                <tr key={user.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`badge ${roleColors[user.role]}`}>{user.role}</span>
                  </td>
                  <td className="py-3 px-3 text-gray-600">{user.department}</td>
                  <td className="py-3 px-3">
                    <span className={`badge ${user.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>{user.status}</span>
                  </td>
                  <td className="py-3 px-3 text-gray-500 text-xs">
                    {new Date(user.lastLogin).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex gap-1.5">
                      <button className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"><Edit size={14} /></button>
                      <button className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"><Shield size={14} /></button>
                      <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAdd && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Add New User</h2>
              <button onClick={() => setShowAdd(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Full Name *</label>
                  <input type="text" className="input-field" placeholder="Enter full name" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email *</label>
                  <input type="email" className="input-field" placeholder="email@college.edu" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Role *</label>
                  <select className="input-field">
                    <option>Organizer</option>
                    <option>Faculty Head</option>
                    <option>Admin</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Department *</label>
                  <select className="input-field">
                    <option>Computer Science</option>
                    <option>Information Technology</option>
                    <option>Electronics</option>
                    <option>Mechanical</option>
                    <option>Civil</option>
                    <option>MBA</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Access Modules</label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  {['Dashboard', 'Events', 'Budget', 'Documents', 'Reports', 'Users'].map(mod => (
                    <label key={mod} className="flex items-center gap-2 text-sm text-gray-600">
                      <input type="checkbox" className="rounded border-gray-300" defaultChecked /> {mod}
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-100">
              <button onClick={() => setShowAdd(false)} className="btn-secondary">Cancel</button>
              <button className="btn-primary" onClick={() => setShowAdd(false)}>Create User</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
