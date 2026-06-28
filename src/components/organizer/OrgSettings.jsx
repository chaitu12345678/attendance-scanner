import { useState } from 'react';
import { Save, Upload, Bell, Link2, Users, Shield } from 'lucide-react';

export default function OrgSettings() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-0.5">Manage your forum profile and preferences</p>
      </div>

      <div className="flex gap-2 border-b border-gray-100 flex-wrap">
        {[
          { id: 'profile', label: 'Profile', icon: Users },
          { id: 'notifications', label: 'Notifications', icon: Bell },
          { id: 'integrations', label: 'Integrations', icon: Link2 },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium ${activeTab === tab.id ? 'tab-active' : 'tab-inactive'}`}
          >
            <tab.icon size={16} /> {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'profile' && (
        <div className="card max-w-2xl">
          <h2 className="font-semibold text-gray-900 mb-4">Forum Profile</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 gradient-bg rounded-2xl flex items-center justify-center text-white text-2xl font-bold">TI</div>
              <div>
                <button className="btn-secondary text-xs"><Upload size={14} /> Change Logo</button>
                <p className="text-[11px] text-gray-400 mt-1">PNG, JPG up to 2MB</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Forum Name</label>
                <input type="text" className="input-field" defaultValue="Tech Innovators Forum" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Department</label>
                <input type="text" className="input-field" defaultValue="Computer Science" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Forum Head</label>
                <input type="text" className="input-field" defaultValue="Arjun Mehta" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Total Members</label>
                <input type="number" className="input-field" defaultValue="45" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1.5 block">Description</label>
              <textarea className="input-field" rows={3} defaultValue="A student-led forum dedicated to technology innovation, hackathons, and technical skill development." />
            </div>
            <button className="btn-primary"><Save size={16} /> Save Changes</button>
          </div>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="card max-w-2xl">
          <h2 className="font-semibold text-gray-900 mb-4">Notification Preferences</h2>
          <div className="space-y-4">
            {[
              { label: 'Event approval updates', desc: 'Get notified when events are approved or rejected', on: true },
              { label: 'Budget request responses', desc: 'Notifications for budget approval status changes', on: true },
              { label: 'Task assignments', desc: 'When new tasks are assigned to you or your team', on: true },
              { label: 'Document comments', desc: 'New comments on your uploaded documents', on: false },
              { label: 'Chat messages', desc: 'Real-time notifications for new messages', on: true },
              { label: 'Email notifications', desc: 'Receive email copies of important notifications', on: false },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
                <button className={`w-10 h-5.5 rounded-full relative transition-colors ${item.on ? 'bg-primary-600' : 'bg-gray-300'}`}>
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all shadow ${item.on ? 'right-0.5' : 'left-0.5'}`} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'integrations' && (
        <div className="card max-w-2xl">
          <h2 className="font-semibold text-gray-900 mb-4">Integrations</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Link2 size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">College ERP System</p>
                  <p className="text-xs text-gray-500">Sync student data and event records</p>
                </div>
              </div>
              <span className="badge badge-success">Connected</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Shield size={20} className="text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Google Workspace</p>
                  <p className="text-xs text-gray-500">Calendar and document sync</p>
                </div>
              </div>
              <button className="btn-secondary text-xs">Connect</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
