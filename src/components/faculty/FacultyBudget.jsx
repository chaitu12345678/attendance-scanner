import { Wallet, TrendingUp, AlertTriangle, Eye } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import StatCard from '../shared/StatCard';
import { forums, monthlyBudgetData } from '../../data/mockData';

export default function FacultyBudget() {
  const totalAllocated = forums.reduce((sum, f) => sum + f.budget, 0);
  const totalSpent = forums.reduce((sum, f) => sum + f.spent, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Budget Monitoring</h1>
        <p className="text-sm text-gray-500 mt-0.5">Real-time expense tracking across all forums</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Allocated" value={`₹${(totalAllocated/1000).toFixed(0)}K`} icon={Wallet} color="blue" />
        <StatCard title="Total Spent" value={`₹${(totalSpent/1000).toFixed(0)}K`} icon={TrendingUp} color="purple" />
        <StatCard title="Utilization Rate" value={`${Math.round((totalSpent/totalAllocated)*100)}%`} icon={AlertTriangle} color="orange" />
      </div>

      <div className="card">
        <h2 className="font-semibold text-gray-900 mb-4">Monthly Overview</h2>
        <ResponsiveContainer width="100%" height={300}>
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
        <h2 className="font-semibold text-gray-900 mb-4">Forum-wise Budget Status</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Forum</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Head</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Allocated</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Spent</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Remaining</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Utilization</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {forums.map(f => {
                const util = Math.round((f.spent / f.budget) * 100);
                return (
                  <tr key={f.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="py-3 px-3 font-medium text-gray-900">{f.name}</td>
                    <td className="py-3 px-3 text-gray-600">{f.head}</td>
                    <td className="py-3 px-3 text-gray-900">₹{f.budget.toLocaleString()}</td>
                    <td className="py-3 px-3 text-gray-900">₹{f.spent.toLocaleString()}</td>
                    <td className="py-3 px-3 text-gray-900">₹{(f.budget - f.spent).toLocaleString()}</td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-100 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${util > 80 ? 'bg-red-500' : util > 50 ? 'bg-yellow-500' : 'bg-green-500'}`}
                            style={{ width: `${util}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium">{util}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <button className="text-primary-600 hover:underline text-xs flex items-center gap-1">
                        <Eye size={12} /> Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
