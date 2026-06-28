import { Download, FileText, Share2, Sparkles } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { events, participationTrendsData } from '../../data/mockData';

export default function FacultyReports() {
  const completedEvents = events.filter(e => e.status === 'completed');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
          <p className="text-sm text-gray-500 mt-0.5">View and download event reports from all forums</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-primary"><Sparkles size={16} /> Generate Summary</button>
          <button className="btn-secondary"><Download size={16} /> Export All</button>
        </div>
      </div>

      <div className="card">
        <h2 className="font-semibold text-gray-900 mb-4">Participation Trends</h2>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={participationTrendsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} />
            <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
            <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0' }} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Line type="monotone" dataKey="participants" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 4 }} name="Participants" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h2 className="font-semibold text-gray-900 mb-4">Completed Event Reports</h2>
        <div className="space-y-3">
          {completedEvents.map(event => (
            <div key={event.id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center shrink-0">
                  <FileText size={20} className="text-primary-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{event.name}</h3>
                  <p className="text-xs text-gray-500">{event.category} | {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="text-center">
                  <p className="text-xs text-gray-400">Attendance</p>
                  <p className="font-semibold">{event.participants}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">Spent</p>
                  <p className="font-semibold">₹{event.spent.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">Score</p>
                  <p className="font-semibold text-green-600">{event.satisfaction}%</p>
                </div>
                <div className="flex gap-2">
                  <button className="btn-secondary text-xs px-2.5 py-1.5"><Download size={12} /> Download</button>
                  <button className="btn-secondary text-xs px-2.5 py-1.5"><Share2 size={12} /> Share</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
