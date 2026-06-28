import { Download, FileText, BarChart3, TrendingUp, Calendar, Users, Sparkles } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';
import { events, eventPerformanceData, participationTrendsData } from '../../data/mockData';

export default function OrgReports() {
  const completedEvents = events.filter(e => e.status === 'completed');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-sm text-gray-500 mt-0.5">Auto-generated reports and performance analytics</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button className="btn-primary"><Sparkles size={16} /> Generate AI Report</button>
          <button className="btn-secondary"><Download size={16} /> Export PDF</button>
          <button className="btn-secondary"><Download size={16} /> Export Excel</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card">
          <h2 className="font-semibold text-gray-900 mb-4">Participation Trends</h2>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={participationTrendsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
              <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Line type="monotone" dataKey="participants" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 4 }} name="Participants" />
              <Line type="monotone" dataKey="events" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6', r: 4 }} name="Events" yAxisId="right" />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12, fill: '#64748b' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 className="font-semibold text-gray-900 mb-4">Event Satisfaction Scores</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={eventPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis tick={{ fontSize: 12, fill: '#64748b' }} domain={[0, 100]} />
              <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0' }} />
              <Bar dataKey="satisfaction" fill="url(#gradient)" radius={[4, 4, 0, 0]} name="Satisfaction %" />
              <defs>
                <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-900">Post-Event Reports</h2>
          <button className="text-sm text-primary-600 hover:underline">Annual Summary</button>
        </div>
        <div className="space-y-3">
          {completedEvents.map(event => (
            <div key={event.id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100/80 transition-colors">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center shrink-0">
                  <FileText size={20} className="text-primary-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{event.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} | {event.category}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 text-sm">
                <div className="text-center">
                  <p className="text-xs text-gray-400">Attendance</p>
                  <p className="font-semibold text-gray-900">{event.participants}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">Budget Spent</p>
                  <p className="font-semibold text-gray-900">₹{event.spent.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">Satisfaction</p>
                  <p className="font-semibold text-green-600">{event.satisfaction}%</p>
                </div>
                <div className="flex gap-2">
                  <button className="btn-secondary text-xs px-2.5 py-1.5"><Download size={12} /> PDF</button>
                  <button className="btn-secondary text-xs px-2.5 py-1.5"><Download size={12} /> Excel</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
