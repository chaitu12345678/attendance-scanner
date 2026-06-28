import { useState } from 'react';
import { Wallet, TrendingUp, TrendingDown, Upload, Download, Filter, X, Plus } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import StatCard from '../shared/StatCard';
import { expenses, monthlyBudgetData, expenseCategoryData } from '../../data/mockData';

export default function OrgBudget() {
  const [catFilter, setCatFilter] = useState('all');
  const [showRequest, setShowRequest] = useState(false);

  const totalApproved = 280000;
  const totalSpent = 101500;
  const remaining = totalApproved - totalSpent;
  const sponsorIncome = 95000;

  const categories = ['all', ...new Set(expenses.map(e => e.category))];
  const filtered = catFilter === 'all' ? expenses : expenses.filter(e => e.category === catFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Budget & Finance</h1>
          <p className="text-sm text-gray-500 mt-0.5">Track expenses, budgets, and sponsorship income</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => setShowRequest(true)} className="btn-primary"><Plus size={16} /> Request Budget</button>
          <button className="btn-secondary"><Download size={16} /> Export Report</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Approved Budget" value={`₹${(totalApproved/1000).toFixed(0)}K`} icon={Wallet} color="blue" />
        <StatCard title="Total Spent" value={`₹${(totalSpent/1000).toFixed(1)}K`} icon={TrendingDown} color="red" />
        <StatCard title="Remaining" value={`₹${(remaining/1000).toFixed(1)}K`} icon={TrendingUp} color="green" trend="up" trendValue="63.8% available" />
        <StatCard title="Sponsor Income" value={`₹${(sponsorIncome/1000).toFixed(0)}K`} icon={TrendingUp} color="purple" trend="up" trendValue="3 sponsors" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card">
          <h2 className="font-semibold text-gray-900 mb-4">Monthly Budget vs Spending</h2>
          <ResponsiveContainer width="100%" height={260}>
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

        <div className="card">
          <h2 className="font-semibold text-gray-900 mb-4">Expense Categories</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={expenseCategoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={95} dataKey="value" paddingAngle={3}>
                {expenseCategoryData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={v => `₹${v.toLocaleString()}`} contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h2 className="font-semibold text-gray-900">Expense Records</h2>
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCatFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  catFilter === cat ? 'gradient-bg text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }`}
              >
                {cat === 'all' ? 'All' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Event</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Category</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Amount</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Date</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Proof</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(exp => (
                <tr key={exp.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="py-3 px-3 font-medium text-gray-900">{exp.event}</td>
                  <td className="py-3 px-3 text-gray-600">{exp.category}</td>
                  <td className="py-3 px-3 font-medium text-gray-900">₹{exp.amount.toLocaleString()}</td>
                  <td className="py-3 px-3 text-gray-500">{new Date(exp.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</td>
                  <td className="py-3 px-3">
                    <button className="text-primary-600 hover:underline text-xs flex items-center gap-1">
                      <Upload size={12} /> {exp.proof}
                    </button>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`badge ${exp.status === 'Verified' ? 'badge-success' : 'badge-warning'}`}>{exp.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showRequest && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Request Additional Budget</h2>
              <button onClick={() => setShowRequest(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Event / Purpose *</label>
                <select className="input-field">
                  <option>TechFest 2026</option>
                  <option>Cultural Night</option>
                  <option>Sports Meet 2026</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Projected Cost (₹) *</label>
                <input type="number" className="input-field" placeholder="e.g. 15000" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Reason *</label>
                <textarea className="input-field" rows={3} placeholder="Explain why additional budget is needed..." />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Supporting Documents</label>
                <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center cursor-pointer hover:border-primary-300 transition-colors">
                  <Upload size={20} className="mx-auto text-gray-400" />
                  <p className="text-xs text-gray-500 mt-1">Upload quotations or estimates</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-100">
              <button onClick={() => setShowRequest(false)} className="btn-secondary">Cancel</button>
              <button className="btn-primary" onClick={() => setShowRequest(false)}>Submit Request</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
