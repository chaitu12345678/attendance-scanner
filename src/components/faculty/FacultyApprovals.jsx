import { useState } from 'react';
import { CheckCircle, XCircle, Eye, MessageSquare, X, Send } from 'lucide-react';
import { approvalRequests } from '../../data/mockData';

export default function FacultyApprovals() {
  const [filter, setFilter] = useState('all');
  const [selectedReq, setSelectedReq] = useState(null);
  const [showFeedback, setShowFeedback] = useState(null);

  const statuses = ['all', 'Pending', 'Under Review', 'Approved', 'Rejected'];
  const filtered = filter === 'all' ? approvalRequests : approvalRequests.filter(r => r.status === filter);

  const statusColors = {
    Pending: 'badge-warning',
    'Under Review': 'badge-info',
    Approved: 'badge-success',
    Rejected: 'badge-danger',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Approvals & Feedback</h1>
        <p className="text-sm text-gray-500 mt-0.5">Review and manage proposals, budgets, and permissions</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {statuses.map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              filter === s ? 'gradient-bg text-white' : 'bg-white text-gray-600 border border-gray-100 hover:border-primary-200'
            }`}
          >
            {s === 'all' ? 'All' : s}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map(req => (
          <div key={req.id} className="card">
            <div className="flex flex-col lg:flex-row lg:items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className={`badge ${req.priority === 'High' ? 'badge-danger' : req.priority === 'Medium' ? 'badge-warning' : 'badge-info'}`}>
                    {req.priority}
                  </span>
                  <span className="badge badge-purple">{req.type}</span>
                  <span className={`badge ${statusColors[req.status]}`}>{req.status}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{req.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{req.description}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                  <span>{req.forum}</span>
                  <span>by {req.submittedBy}</span>
                  <span>{new Date(req.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  <span className="font-medium text-gray-600">₹{req.budget.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex gap-2 shrink-0 flex-wrap">
                <button onClick={() => setSelectedReq(req)} className="btn-secondary text-sm">
                  <Eye size={14} /> View
                </button>
                <button onClick={() => setShowFeedback(req)} className="btn-secondary text-sm">
                  <MessageSquare size={14} /> Feedback
                </button>
                {req.status === 'Pending' && (
                  <>
                    <button className="btn-primary text-sm"><CheckCircle size={14} /> Approve</button>
                    <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-colors">
                      <XCircle size={14} /> Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedReq && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">{selectedReq.title}</h2>
              <button onClick={() => setSelectedReq(null)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500">Type</p>
                  <p className="font-medium text-sm mt-0.5">{selectedReq.type}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500">Forum</p>
                  <p className="font-medium text-sm mt-0.5">{selectedReq.forum}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500">Budget</p>
                  <p className="font-medium text-sm mt-0.5">₹{selectedReq.budget.toLocaleString()}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500">Submitted By</p>
                  <p className="font-medium text-sm mt-0.5">{selectedReq.submittedBy}</p>
                </div>
              </div>
              <div>
                <h3 className="font-medium text-gray-700 text-sm mb-1">Description</h3>
                <p className="text-sm text-gray-600">{selectedReq.description}</p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-100">
              <button onClick={() => setSelectedReq(null)} className="btn-secondary">Close</button>
              <button className="btn-primary"><CheckCircle size={16} /> Approve & Forward</button>
            </div>
          </div>
        </div>
      )}

      {showFeedback && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Feedback: {showFeedback.title}</h2>
              <button onClick={() => setShowFeedback(null)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="p-6">
              <div className="space-y-3 mb-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-gray-700">{showFeedback.submittedBy}</span>
                    <span className="text-[10px] text-gray-400">{new Date(showFeedback.date).toLocaleDateString('en-IN')}</span>
                  </div>
                  <p className="text-sm text-gray-600">Submitted {showFeedback.type.toLowerCase()} for review and approval.</p>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Your Feedback</label>
                <textarea className="input-field" rows={3} placeholder="Add your comments, suggestions, or feedback..." />
              </div>
              <div className="flex items-center justify-end gap-3 mt-4">
                <button onClick={() => setShowFeedback(null)} className="btn-secondary">Cancel</button>
                <button className="btn-primary" onClick={() => setShowFeedback(null)}><Send size={16} /> Send Feedback</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
