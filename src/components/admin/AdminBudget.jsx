import { Wallet, TrendingUp, PieChart as PieIcon, Download, Plus, X } from 'lucide-react';
import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import StatCard from '../shared/StatCard';
import { departmentBudgetData, forums } from '../../data/mockData';

export default function AdminBudget() {
  const [showAllocate, setShowAllocate] = useState(false);
  const totalBudget = departmentBudgetData.reduce((sum, d) => sum + d.budget, 0);
  const totalSpent = departmentBudgetData.reduce((sum, d) => sum + d.spent, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Budget & Fund Allocation</h1>
          <p className="text-sm text-gray-500 mt-0.5">Allocate and monitor funds across departments</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowAllocate(true)} className="btn-primary"><Plus size={16} /> Allocate Funds</button>
          <button className="btn-secondary"><Download size={16} /> Export</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Budget" value={`₹${(totalBudget/100000).toFixed(1)}L`} icon={Wallet} color="blue" />
        <StatCard title="Total Spent" value={`₹${(totalSpent/100000).toFixed(1)}L`} icon={TrendingUp} color="purple" />
        <StatCard title="Utilization" value={`${Math.round((totalSpent/totalBudget)*100)}%`} icon={PieIcon} color="green" />
      </div>

      <div className="card">
        <h2 className="font-semibold text-gray-900 mb-4">Department Budget Overview</h2>
        <ResponsiveContainer width="100%" height={320}>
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
        <h2 className="font-semibold text-gray-900 mb-4">Department Details</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Department</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Events</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Allocated</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Spent</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Remaining</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {departmentBudgetData.map((d, i) => {
                const util = Math.round((d.spent / d.budget) * 100);
                return (
                  <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="py-3 px-3 font-medium text-gray-900">{d.name}</td>
                    <td className="py-3 px-3 text-gray-600">{d.events}</td>
                    <td className="py-3 px-3 text-gray-900">₹{d.budget.toLocaleString()}</td>
                    <td className="py-3 px-3 text-gray-900">₹{d.spent.toLocaleString()}</td>
                    <td className="py-3 px-3 text-gray-900">₹{(d.budget - d.spent).toLocaleString()}</td>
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
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showAllocate && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Allocate Funds</h2>
              <button onClick={() => setShowAllocate(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Department / Forum</label>
                <select className="input-field">
                  {forums.map(f => <option key={f.id}>{f.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Amount (₹)</label>
                <input type="number" className="input-field" placeholder="e.g. 50000" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Purpose</label>
                <textarea className="input-field" rows={2} placeholder="Reason for allocation..." />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-100">
              <button onClick={() => setShowAllocate(false)} className="btn-secondary">Cancel</button>
              <button className="btn-primary" onClick={() => setShowAllocate(false)}>Allocate</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
