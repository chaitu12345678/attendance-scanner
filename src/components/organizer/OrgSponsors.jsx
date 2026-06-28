import { useState } from 'react';
import { Plus, Building2, Mail, Phone, X, FileText, UserCheck, UserX, Clock } from 'lucide-react';
import { sponsors, guests } from '../../data/mockData';

export default function OrgSponsors() {
  const [activeTab, setActiveTab] = useState('sponsors');
  const [showAdd, setShowAdd] = useState(false);

  const statusColors = { Confirmed: 'badge-success', Invited: 'badge-warning', Declined: 'badge-danger' };
  const statusIcons = { Confirmed: UserCheck, Invited: Clock, Declined: UserX };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sponsorships & Guests</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage sponsors, guests, and partnerships</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary">
          <Plus size={16} /> Add {activeTab === 'sponsors' ? 'Sponsor' : 'Guest'}
        </button>
      </div>

      <div className="flex gap-2 border-b border-gray-100">
        {['sponsors', 'guests'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-medium capitalize ${activeTab === tab ? 'tab-active' : 'tab-inactive'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'sponsors' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sponsors.map(s => (
            <div key={s.id} className="card">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center">
                    <Building2 size={22} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{s.company}</h3>
                    <p className="text-sm text-gray-500">{s.event}</p>
                  </div>
                </div>
                <span className={`badge ${statusColors[s.status]}`}>{s.status}</span>
              </div>

              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-medium text-gray-900">₹{s.amount.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Mail size={14} /> {s.email}
                </div>
                <p className="text-xs text-gray-400 bg-gray-50 rounded-lg p-2 mt-2">{s.benefits}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'guests' && (
        <div className="space-y-3">
          {guests.map(g => {
            const StatusIcon = statusIcons[g.status];
            return (
              <div key={g.id} className="card flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-11 h-11 gradient-bg rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0">
                    {g.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{g.name}</h3>
                    <p className="text-xs text-gray-500">{g.role} | {g.organization}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-500">{g.event}</span>
                  <span className={`badge ${statusColors[g.status]}`}>
                    <StatusIcon size={12} className="mr-1" /> {g.status}
                  </span>
                  <button className="text-xs text-primary-600 hover:underline flex items-center gap-1">
                    <FileText size={12} /> Thank You Letter
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showAdd && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Add {activeTab === 'sponsors' ? 'Sponsor' : 'Guest'}</h2>
              <button onClick={() => setShowAdd(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              {activeTab === 'sponsors' ? (
                <>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1.5 block">Company Name *</label>
                    <input type="text" className="input-field" placeholder="e.g. TechCorp India" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Contact Person *</label>
                      <input type="text" className="input-field" placeholder="Name" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Email *</label>
                      <input type="email" className="input-field" placeholder="email@company.com" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Deal Amount (₹)</label>
                      <input type="number" className="input-field" placeholder="50000" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Event</label>
                      <select className="input-field">
                        <option>TechFest 2026</option>
                        <option>Cultural Night</option>
                        <option>Hackathon 3.0</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1.5 block">Benefits Offered</label>
                    <textarea className="input-field" rows={2} placeholder="Logo on banners, stall space..." />
                  </div>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Guest Name *</label>
                      <input type="text" className="input-field" placeholder="Full name" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Role *</label>
                      <select className="input-field">
                        <option>Chief Guest</option>
                        <option>Keynote Speaker</option>
                        <option>Judge</option>
                        <option>Guest Speaker</option>
                        <option>Industry Expert</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Organization</label>
                      <input type="text" className="input-field" placeholder="Company/Institute" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1.5 block">Contact</label>
                      <input type="text" className="input-field" placeholder="+91 XXXXX XXXXX" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1.5 block">Event *</label>
                    <select className="input-field">
                      <option>TechFest 2026</option>
                      <option>Cultural Night</option>
                      <option>Hackathon 3.0</option>
                    </select>
                  </div>
                </>
              )}
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-100">
              <button onClick={() => setShowAdd(false)} className="btn-secondary">Cancel</button>
              <button className="btn-primary" onClick={() => setShowAdd(false)}>Add {activeTab === 'sponsors' ? 'Sponsor' : 'Guest'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
