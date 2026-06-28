import { useState } from 'react';
import { Plus, Search, Filter, Calendar, MapPin, Users, Wallet, Eye, X, Upload, UserPlus } from 'lucide-react';
import { events } from '../../data/mockData';

export default function OrgEvents() {
  const [filter, setFilter] = useState('all');
  const [showCreate, setShowCreate] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const filtered = filter === 'all' ? events : events.filter(e => e.status === filter);

  const statusColors = {
    upcoming: 'badge-info',
    ongoing: 'badge-warning',
    completed: 'badge-success',
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Events & Activities</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage all your forum events and activities</p>
        </div>
        <button onClick={() => setShowCreate(true)} className="btn-primary"><Plus size={16} /> Create New Event</button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center bg-white rounded-lg px-3 py-2 gap-2 border border-gray-100 flex-1">
          <Search size={16} className="text-gray-400" />
          <input type="text" placeholder="Search events..." className="bg-transparent outline-none text-sm flex-1 text-gray-700" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'upcoming', 'ongoing', 'completed'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === f ? 'gradient-bg text-white' : 'bg-white text-gray-600 border border-gray-100 hover:border-primary-200'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(event => (
          <div key={event.id} className="card hover:border-primary-200 border border-transparent transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className={`badge ${statusColors[event.status]}`}>{event.status}</span>
              <span className={`badge ${event.facultyStatus === 'Approved' ? 'badge-success' : 'badge-warning'}`}>
                {event.facultyStatus}
              </span>
            </div>
            <h3 className="font-semibold text-gray-900 text-lg">{event.name}</h3>
            <p className="text-sm text-gray-500 mt-1 line-clamp-2">{event.description}</p>

            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Calendar size={14} className="text-primary-500" />
                {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin size={14} className="text-primary-500" />
                {event.venue}
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1"><Users size={14} className="text-primary-500" /> {event.participants}</span>
                <span className="flex items-center gap-1"><Wallet size={14} className="text-primary-500" /> ₹{event.budget.toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between">
              <span className="text-xs text-gray-400">{event.category}</span>
              <button
                onClick={() => setSelectedEvent(event)}
                className="text-sm text-primary-600 font-medium hover:underline flex items-center gap-1"
              >
                <Eye size={14} /> View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {showCreate && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Create New Event</h2>
              <button onClick={() => setShowCreate(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Event Name *</label>
                  <input type="text" className="input-field" placeholder="e.g. TechFest 2026" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Date *</label>
                  <input type="date" className="input-field" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Event Type *</label>
                  <select className="input-field">
                    <option>Technical</option>
                    <option>Cultural</option>
                    <option>Sports</option>
                    <option>Webinar</option>
                    <option>Industry Visit</option>
                    <option>Placement</option>
                    <option>Networking</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Venue *</label>
                  <input type="text" className="input-field" placeholder="e.g. Main Auditorium" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Expected Participants</label>
                  <input type="number" className="input-field" placeholder="e.g. 200" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Registration Fees (₹)</label>
                  <input type="number" className="input-field" placeholder="0 for free" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Description *</label>
                <textarea className="input-field" rows={3} placeholder="Describe the event objectives and activities..." />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Objectives</label>
                <textarea className="input-field" rows={2} placeholder="Key objectives of the event..." />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Upload Proposal</label>
                  <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center cursor-pointer hover:border-primary-300 transition-colors">
                    <Upload size={20} className="mx-auto text-gray-400" />
                    <p className="text-xs text-gray-500 mt-1">Drop files or click to upload</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Add Team Members</label>
                  <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center cursor-pointer hover:border-primary-300 transition-colors">
                    <UserPlus size={20} className="mx-auto text-gray-400" />
                    <p className="text-xs text-gray-500 mt-1">Select team members</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-100">
              <button onClick={() => setShowCreate(false)} className="btn-secondary">Cancel</button>
              <button className="btn-primary" onClick={() => setShowCreate(false)}>Submit for Faculty Approval</button>
            </div>
          </div>
        </div>
      )}

      {selectedEvent && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div>
                <h2 className="text-xl font-bold text-gray-900">{selectedEvent.name}</h2>
                <p className="text-sm text-gray-500 mt-0.5">{selectedEvent.category} | {selectedEvent.venue}</p>
              </div>
              <button onClick={() => setSelectedEvent(null)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>

            <div className="border-b border-gray-100">
              <div className="flex gap-0 px-6">
                {['overview', 'participants', 'gallery', 'feedback'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-3 text-sm font-medium capitalize ${activeTab === tab ? 'tab-active' : 'tab-inactive'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6">
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <p className="text-gray-700">{selectedEvent.description}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Date</p>
                      <p className="font-semibold text-sm mt-1">{new Date(selectedEvent.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Participants</p>
                      <p className="font-semibold text-sm mt-1">{selectedEvent.participants}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Budget</p>
                      <p className="font-semibold text-sm mt-1">₹{selectedEvent.budget.toLocaleString()}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 text-center">
                      <p className="text-xs text-gray-500">Satisfaction</p>
                      <p className="font-semibold text-sm mt-1">{selectedEvent.satisfaction > 0 ? `${selectedEvent.satisfaction}%` : 'N/A'}</p>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'participants' && (
                <div className="text-center py-12 text-gray-400">
                  <Users size={48} className="mx-auto mb-3 text-gray-300" />
                  <p className="font-medium">Participant list for {selectedEvent.name}</p>
                  <p className="text-sm mt-1">{selectedEvent.participants} registered participants</p>
                </div>
              )}
              {activeTab === 'gallery' && (
                <div className="text-center py-12 text-gray-400">
                  <Upload size={48} className="mx-auto mb-3 text-gray-300" />
                  <p className="font-medium">Upload event photos</p>
                  <p className="text-sm mt-1">Photos will appear here after upload</p>
                  <button className="btn-primary mt-4"><Upload size={16} /> Upload Photos</button>
                </div>
              )}
              {activeTab === 'feedback' && (
                <div className="space-y-3">
                  {selectedEvent.satisfaction > 0 ? (
                    <div className="bg-green-50 rounded-lg p-4">
                      <p className="text-sm font-medium text-green-800">Average Satisfaction Score</p>
                      <p className="text-3xl font-bold text-green-700 mt-1">{selectedEvent.satisfaction}%</p>
                    </div>
                  ) : (
                    <div className="text-center py-12 text-gray-400">
                      <p className="font-medium">No feedback collected yet</p>
                      <p className="text-sm mt-1">Feedback will be available after the event</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
