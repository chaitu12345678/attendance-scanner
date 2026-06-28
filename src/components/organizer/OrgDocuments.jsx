import { useState } from 'react';
import { Upload, FileText, Search, MessageSquare, X } from 'lucide-react';
import ApprovalFlow from '../shared/ApprovalFlow';
import { documents } from '../../data/mockData';

export default function OrgDocuments() {
  const [showUpload, setShowUpload] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState(null);

  const statusColors = {
    'Approved': 'badge-success',
    'Under Review': 'badge-warning',
    'Pending': 'badge-info',
    'Rejected': 'badge-danger',
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Permissions & Documents</h1>
          <p className="text-sm text-gray-500 mt-0.5">Upload and track approval status of documents</p>
        </div>
        <button onClick={() => setShowUpload(true)} className="btn-primary"><Upload size={16} /> Upload Document</button>
      </div>

      <div className="flex items-center bg-white rounded-lg px-3 py-2 gap-2 border border-gray-100">
        <Search size={16} className="text-gray-400" />
        <input type="text" placeholder="Search documents..." className="bg-transparent outline-none text-sm flex-1 text-gray-700" />
      </div>

      <div className="space-y-3">
        {documents.map(doc => (
          <div key={doc.id} className="card flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center shrink-0">
                <FileText size={20} className="text-primary-600" />
              </div>
              <div className="min-w-0">
                <h3 className="font-medium text-gray-900 truncate">{doc.name}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{doc.type} | {doc.event} | Uploaded {new Date(doc.uploadDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <ApprovalFlow facultyStatus={doc.facultyStatus} principalStatus={doc.principalStatus} />
              <span className={`badge ${statusColors[doc.status]}`}>{doc.status}</span>
              <button
                onClick={() => setSelectedDoc(doc)}
                className="text-sm text-primary-600 hover:underline flex items-center gap-1"
              >
                <MessageSquare size={14} /> Discussion
              </button>
            </div>
          </div>
        ))}
      </div>

      {showUpload && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Upload Document</h2>
              <button onClick={() => setShowUpload(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Document Type *</label>
                <select className="input-field">
                  <option>Proposal</option>
                  <option>Permission Letter</option>
                  <option>Budget Report</option>
                  <option>Certificate</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Related Event *</label>
                <select className="input-field">
                  <option>TechFest 2026</option>
                  <option>Cultural Night</option>
                  <option>Sports Meet 2026</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Upload File *</label>
                <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center cursor-pointer hover:border-primary-300 transition-colors">
                  <Upload size={32} className="mx-auto text-gray-400" />
                  <p className="text-sm text-gray-500 mt-2">Drop your file here or click to browse</p>
                  <p className="text-xs text-gray-400 mt-1">PDF, DOC, DOCX up to 10MB</p>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Notes</label>
                <textarea className="input-field" rows={2} placeholder="Add any notes for the reviewer..." />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-100">
              <button onClick={() => setShowUpload(false)} className="btn-secondary">Cancel</button>
              <button className="btn-primary" onClick={() => setShowUpload(false)}>Upload & Submit</button>
            </div>
          </div>
        </div>
      )}

      {selectedDoc && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">{selectedDoc.name}</h2>
              <button onClick={() => setSelectedDoc(null)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <ApprovalFlow facultyStatus={selectedDoc.facultyStatus} principalStatus={selectedDoc.principalStatus} />
              </div>
              <h3 className="font-medium text-gray-700 text-sm mb-3">Discussion Thread</h3>
              <div className="space-y-3 mb-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-gray-700">Arjun Mehta</span>
                    <span className="text-[10px] text-gray-400">2 days ago</span>
                  </div>
                  <p className="text-sm text-gray-600">Submitted the document for review. Please check and provide feedback.</p>
                </div>
                {selectedDoc.status === 'Under Review' && (
                  <div className="bg-blue-50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-blue-700">Dr. Rajesh Kumar</span>
                      <span className="text-[10px] text-gray-400">1 day ago</span>
                    </div>
                    <p className="text-sm text-blue-800">Reviewed and approved. Forwarding to Principal for final sign-off.</p>
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <input type="text" className="input-field flex-1" placeholder="Add a comment..." />
                <button className="btn-primary px-3">Send</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
