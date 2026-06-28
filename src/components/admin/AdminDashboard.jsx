import { Calendar, Users, Wallet, TrendingUp, Building2, Award, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from 'recharts';
import { Link } from 'react-router-dom';
import StatCard from '../shared/StatCard';
import { events, forums, departmentBudgetData } from '../../data/mockData';

export default function AdminDashboard() {
  const totalEvents = events.length;
  const totalParticipants = events.reduce((sum, e) => sum + e.participants, 0);
  const totalBudget = departmentBudgetData.reduce((sum, d) => sum + d.budget, 0);
  const totalSpent = departmentBudgetData.reduce((sum, d) => sum + d.spent, 0);

  const deptPieData = departmentBudgetData.map((d, i) => ({
    name: d.name,
    value: d.spent,
    color: ['#3b82f6', '#8b5cf6', '#06b6d4', '#f59e0b', '#10b981', '#ef4444'][i],
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">College Overview</h1>
          <p className="text-sm text-gray-500 mt-0.5">Welcome, Dr. S. Patil. Complete campus activity summary.</p>
        </div>
        <div className="flex gap-2">
          <Link to="/admin/analytics" className="btn-primary"><TrendingUp size={16} /> Analytics</Link>
          <Link to="/admin/reports" className="btn-secondary"><Award size={16} /> Annual Report</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Events" value={totalEvents} icon={Calendar} color="blue" trend="up" trendValue="+3 this month" />
        <StatCard title="Total Participants" value={totalParticipants.toLocaleString()} icon={Users} color="purple" trend="up" trendValue="+22% YoY" />
        <StatCard title="Total Budget" value={`₹${(totalBudget/100000).toFixed(1)}L`} icon={Wallet} color="green" />
        <StatCard title="Active Forums" value={forums.length} icon={Building2} color="orange" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 card">
          <h2 className="font-semibold text-gray-900 mb-4">Department-wise Budget Allocation</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentBudgetData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis tick={{ fontSize: 12, fill: '#64748b' }} tickFormatter={v => `₹${v/1000}K`} />
              <Tooltip formatter={v => `₹${v.toLocaleString()}`} contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="budget" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Allocated" />
              <Bar dataKey="spent" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Spent" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 className="font-semibold text-gray-900 mb-4">Fund Distribution</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={deptPieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={3}>
                {deptPieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={v => `₹${v.toLocaleString()}`} contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0' }} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Recent Approved Events</h2>
            <Link to="/admin/calendar" className="text-sm text-primary-600 hover:underline flex items-center gap-1">
              Calendar <ArrowRight size={14} />
            </Link>
          </div>
          <div className="space-y-2.5">
            {events.filter(e => e.facultyStatus === 'Approved').slice(0, 5).map(event => (
              <div key={event.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100/70 transition-colors">
                <div className={`w-2 h-2 rounded-full shrink-0 ${
                  event.status === 'completed' ? 'bg-green-500' : event.status === 'ongoing' ? 'bg-yellow-500' : 'bg-blue-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-gray-900 truncate">{event.name}</h3>
                  <p className="text-xs text-gray-500">{new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} | {event.venue}</p>
                </div>
                <span className={`badge ${event.status === 'completed' ? 'badge-success' : event.status === 'ongoing' ? 'badge-warning' : 'badge-info'} shrink-0`}>
                  {event.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Sponsorship & CSR Summary</h2>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 text-center">
                <p className="text-xs text-gray-500">Total Sponsorships</p>
                <p className="text-2xl font-bold gradient-text mt-1">₹95K</p>
                <p className="text-xs text-gray-400 mt-1">3 sponsors</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-cyan-50 rounded-xl p-4 text-center">
                <p className="text-xs text-gray-500">CSR Activities</p>
                <p className="text-2xl font-bold text-green-600 mt-1">4</p>
                <p className="text-xs text-gray-400 mt-1">This semester</p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">TechCorp India</p>
                  <p className="text-xs text-gray-500">TechFest 2026 | ₹50,000</p>
                </div>
                <span className="badge badge-success">Active</span>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">CodeNation</p>
                  <p className="text-xs text-gray-500">Hackathon 3.0 | ₹30,000</p>
                </div>
                <span className="badge badge-success">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
