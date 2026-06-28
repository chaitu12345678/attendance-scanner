import { Download, FileText, Sparkles, Shield, CheckCircle } from 'lucide-react';
import { events, departmentBudgetData } from '../../data/mockData';

export default function AdminReports() {
  const completedEvents = events.filter(e => e.status === 'completed');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Compliance</h1>
          <p className="text-sm text-gray-500 mt-0.5">Annual reports, compliance, and audit trails</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-primary"><Sparkles size={16} /> Generate Annual Report</button>
          <button className="btn-secondary"><Download size={16} /> Export All</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card bg-gradient-to-br from-blue-50 to-purple-50">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center text-white">
              <FileText size={20} />
            </div>
            <h3 className="font-semibold text-gray-900">Annual Event Report</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">Comprehensive report of all events, budgets, and outcomes for the academic year 2025-26.</p>
          <button className="btn-primary w-full justify-center"><Download size={16} /> Download PDF</button>
        </div>

        <div className="card bg-gradient-to-br from-green-50 to-cyan-50">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white">
              <Shield size={20} />
            </div>
            <h3 className="font-semibold text-gray-900">Compliance Report</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">Audit trail of all approvals, fund disbursements, and policy adherence.</p>
          <button className="btn-primary w-full justify-center"><Download size={16} /> Download PDF</button>
        </div>

        <div className="card bg-gradient-to-br from-orange-50 to-yellow-50">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white">
              <CheckCircle size={20} />
            </div>
            <h3 className="font-semibold text-gray-900">Financial Summary</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">Complete financial overview including sponsorships, budgets, and expenditures.</p>
          <button className="btn-primary w-full justify-center"><Download size={16} /> Download Excel</button>
        </div>
      </div>

      <div className="card">
        <h2 className="font-semibold text-gray-900 mb-4">Event Reports</h2>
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
                  <p className="text-xs text-gray-400">Budget Spent</p>
                  <p className="font-semibold">₹{event.spent.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">Satisfaction</p>
                  <p className="font-semibold text-green-600">{event.satisfaction}%</p>
                </div>
                <button className="btn-secondary text-xs"><Download size={12} /> Download</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2 className="font-semibold text-gray-900 mb-4">Department Summary</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Department</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Events</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Budget</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Spent</th>
                <th className="text-left py-3 px-3 text-gray-500 font-medium">Compliance</th>
              </tr>
            </thead>
            <tbody>
              {departmentBudgetData.map((d, i) => (
                <tr key={i} className="border-b border-gray-50">
                  <td className="py-3 px-3 font-medium text-gray-900">{d.name}</td>
                  <td className="py-3 px-3 text-gray-600">{d.events}</td>
                  <td className="py-3 px-3">₹{d.budget.toLocaleString()}</td>
                  <td className="py-3 px-3">₹{d.spent.toLocaleString()}</td>
                  <td className="py-3 px-3"><span className="badge badge-success">Compliant</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
