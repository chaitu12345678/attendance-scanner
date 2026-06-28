import { useState } from 'react';
import { Plus, Clock, CheckCircle2, Circle, AlertCircle, Users } from 'lucide-react';
import { tasks, teamMembers } from '../../data/mockData';

export default function OrgTasks() {
  const [activeTab, setActiveTab] = useState('board');
  const columns = {
    'todo': { label: 'To Do', color: 'bg-gray-100 text-gray-700', items: tasks.filter(t => t.status === 'todo') },
    'in-progress': { label: 'In Progress', color: 'bg-blue-100 text-blue-700', items: tasks.filter(t => t.status === 'in-progress') },
    'done': { label: 'Done', color: 'bg-green-100 text-green-700', items: tasks.filter(t => t.status === 'done') },
  };

  const priorityColors = { high: 'badge-danger', medium: 'badge-warning', low: 'badge-info' };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tasks & Team</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage tasks and track team progress</p>
        </div>
        <button className="btn-primary"><Plus size={16} /> Add Task</button>
      </div>

      <div className="flex gap-2 border-b border-gray-100 pb-0">
        {['board', 'team'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-medium capitalize ${activeTab === tab ? 'tab-active' : 'tab-inactive'}`}
          >
            {tab === 'board' ? 'Task Board' : 'Team Members'}
          </button>
        ))}
      </div>

      {activeTab === 'board' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(columns).map(([key, col]) => (
            <div key={key} className="bg-gray-50/50 rounded-xl p-3">
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-gray-700 text-sm">{col.label}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${col.color}`}>{col.items.length}</span>
                </div>
                <button className="text-gray-400 hover:text-gray-600"><Plus size={16} /></button>
              </div>
              <div className="space-y-2.5">
                {col.items.map(task => (
                  <div key={task.id} className="bg-white rounded-xl p-3.5 shadow-sm border border-gray-100 hover:border-primary-200 hover:shadow transition-all cursor-pointer">
                    <div className="flex items-start justify-between">
                      <h4 className="text-sm font-medium text-gray-800 flex-1 pr-2">{task.title}</h4>
                      <span className={`badge ${priorityColors[task.priority]} shrink-0`}>{task.priority}</span>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-6 h-6 gradient-bg rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                          {task.assignee.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-xs text-gray-500">{task.assignee.split(' ')[0]}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <Clock size={12} />
                        {new Date(task.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'team' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {teamMembers.map(member => (
            <div key={member.id} className="card text-center">
              <div className="w-14 h-14 gradient-bg rounded-full flex items-center justify-center text-white text-lg font-bold mx-auto">
                {member.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h3 className="font-semibold text-gray-900 mt-3">{member.name}</h3>
              <p className="text-sm text-gray-500">{member.role}</p>
              <p className="text-xs text-gray-400 mt-0.5">{member.department} Department</p>

              <div className="mt-4 pt-3 border-t border-gray-50">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Tasks</span>
                  <span className="font-medium">{member.completed}/{member.tasks}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2">
                  <div
                    className="gradient-bg h-1.5 rounded-full transition-all"
                    style={{ width: `${(member.completed / member.tasks) * 100}%` }}
                  />
                </div>
                <p className="text-[11px] text-gray-400 mt-1">{Math.round((member.completed / member.tasks) * 100)}% completed</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
