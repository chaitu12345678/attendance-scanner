import { Clock, CheckCircle, Calendar, Users, AlertTriangle, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Link } from 'react-router-dom';
import StatCard from '../shared/StatCard';
import { approvalRequests, forums, events, monthlyBudgetData } from '../../data/mockData';

export default function FacultyDashboard() {
  const pendingApprovals = approvalRequests.filter(a => a.status === 'Pending').length;
  const upcomingEvents = events.filter(e => e.status === 'upcoming').length;
  const activeForums = forums.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Faculty Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">Welcome, Dr. Rajesh Kumar. Here's your overview.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Pending Approvals" value={pendingApprovals} icon={Clock} color="orange" trend="up" trendValue="2 new today" />
        <StatCard title="Upcoming Events" value={upcomingEvents} icon={Calendar} color="blue" />
        <StatCard title="Active Forums" value={activeForums} icon={Users} color="purple" />
        <StatCard title="Approved This Month" value="12" icon={CheckCircle} color="green" trend="up" trendValue="+4 from last month" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Pending Approvals</h2>
            <Link to="/faculty/approvals" className="text-sm text-primary-600 hover:underline flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="space-y-3">
            {approvalRequests.filter(a => a.status === 'Pending').map(req => (
              <div key={req.id} className="flex flex-col sm:flex-row sm:items-center gap-3 p-3.5 bg-gray-50 rounded-xl hover:bg-gray-100/70 transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`badge ${req.priority === 'High' ? 'badge-danger' : 'badge-warning'}`}>{req.priority}</span>
                    <span className="badge badge-info">{req.type}</span>
                  </div>
                  <h3 className="font-medium text-gray-900">{req.title}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{req.forum} | by {req.submittedBy} | ₹{req.budget.toLocaleString()}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button className="btn-primary text-xs px-3 py-1.5">Approve</button>
                  <button className="btn-secondary text-xs px-3 py-1.5">Review</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="font-semibold text-gray-900 mb-4">Active Forums</h2>
          <div className="space-y-3">
            {forums.slice(0, 5).map(forum => (
              <div key={forum.id} className="p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-sm font-medium text-gray-900 truncate pr-2">{forum.name}</h3>
                  <span className="badge badge-info shrink-0">{forum.activeEvents} events</span>
                </div>
                <p className="text-xs text-gray-500">{forum.head} | {forum.members} members</p>
                <div className="mt-2">
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                    <span>Budget Used</span>
                    <span className="font-medium">{Math.round((forum.spent / forum.budget) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className="gradient-bg h-1.5 rounded-full"
                      style={{ width: `${(forum.spent / forum.budget) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="font-semibold text-gray-900 mb-4">Budget Monitoring - All Forums</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={monthlyBudgetData} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} />
            <YAxis tick={{ fontSize: 12, fill: '#64748b' }} tickFormatter={v => `₹${v/1000}K`} />
            <Tooltip formatter={v => `₹${v.toLocaleString()}`} contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0' }} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Bar dataKey="allocated" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Allocated" />
            <Bar dataKey="spent" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Spent" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
