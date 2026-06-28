import { useState } from 'react';
import { Calendar, Users, Wallet, TrendingUp, Plus, FileText, Upload, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from 'recharts';
import { Link } from 'react-router-dom';
import StatCard from '../shared/StatCard';
import { events, notifications, eventPerformanceData } from '../../data/mockData';

export default function OrgDashboard() {
  const [loading, setLoading] = useState(false);

  const completedEvents = events.filter(e => e.status === 'completed');
  const totalParticipants = completedEvents.reduce((sum, e) => sum + e.participants, 0);
  const totalBudget = events.reduce((sum, e) => sum + e.budget, 0);
  const totalSpent = events.reduce((sum, e) => sum + e.spent, 0);
  const sponsorRevenue = 95000;

  const upcomingEvents = events.filter(e => e.status === 'upcoming').slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-sm text-gray-500 mt-0.5">Welcome back, Arjun! Here's your forum summary.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Link to="/organizer/events" className="btn-primary"><Plus size={16} /> Create Event</Link>
          <Link to="/organizer/budget" className="btn-secondary"><Wallet size={16} /> Request Budget</Link>
          <Link to="/organizer/documents" className="btn-secondary"><Upload size={16} /> Upload Doc</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Events This Semester" value={events.length} icon={Calendar} color="blue" trend="up" trendValue="+2 from last sem" loading={loading} />
        <StatCard title="Total Participants" value={totalParticipants.toLocaleString()} icon={Users} color="purple" trend="up" trendValue="+18% growth" loading={loading} />
        <StatCard title="Budget Used" value={`₹${(totalSpent/1000).toFixed(0)}K / ₹${(totalBudget/1000).toFixed(0)}K`} icon={Wallet} color="green" loading={loading} />
        <StatCard title="Sponsor Revenue" value={`₹${(sponsorRevenue/1000).toFixed(0)}K`} icon={TrendingUp} color="orange" trend="up" trendValue="3 sponsors" loading={loading} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Event Performance</h2>
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600 outline-none">
              <option>This Semester</option>
              <option>Last Semester</option>
              <option>This Year</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={eventPerformanceData} barGap={8}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} />
              <YAxis tick={{ fontSize: 12, fill: '#64748b' }} />
              <Tooltip
                contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="attendance" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Attendance" />
              <Bar dataKey="satisfaction" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Satisfaction %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Notifications</h2>
            <span className="text-xs text-primary-600 cursor-pointer hover:underline">View All</span>
          </div>
          <div className="space-y-3">
            {notifications.slice(0, 5).map(n => (
              <div key={n.id} className={`flex items-start gap-2.5 p-2.5 rounded-lg ${!n.read ? 'bg-primary-50/40' : 'hover:bg-gray-50'} cursor-pointer transition-colors`}>
                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                  n.type === 'success' ? 'bg-green-500' : n.type === 'warning' ? 'bg-yellow-500' : n.type === 'danger' ? 'bg-red-500' : 'bg-blue-500'
                }`} />
                <div>
                  <p className="text-sm text-gray-700 leading-snug">{n.message}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-900">Upcoming Events</h2>
          <Link to="/organizer/events" className="text-sm text-primary-600 hover:underline flex items-center gap-1">
            View All <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {upcomingEvents.map(event => (
            <div key={event.id} className="border border-gray-100 rounded-xl p-4 hover:border-primary-200 hover:shadow-sm transition-all">
              <div className="flex items-center justify-between mb-2">
                <span className="badge badge-info">{event.category}</span>
                <span className={`badge ${event.facultyStatus === 'Approved' ? 'badge-success' : 'badge-warning'}`}>
                  {event.facultyStatus}
                </span>
              </div>
              <h3 className="font-semibold text-gray-900 mt-2">{event.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
              <div className="flex items-center gap-3 mt-3 text-xs text-gray-500">
                <span className="flex items-center gap-1"><Users size={12} /> {event.participants}</span>
                <span className="flex items-center gap-1"><Wallet size={12} /> ₹{(event.budget/1000).toFixed(0)}K</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
