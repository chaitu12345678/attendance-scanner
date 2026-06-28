import { useState } from 'react';
import { Send, Phone, Video, Hash, Bot } from 'lucide-react';
import { chatMessages } from '../../data/mockData';

export default function OrgComms() {
  const [activeChannel, setActiveChannel] = useState('Event Queries');
  const [input, setInput] = useState('');
  const channels = ['Event Queries', 'Budget Approval', 'Documentation'];
  const filtered = chatMessages.filter(m => m.channel === activeChannel);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Communication Hub</h1>
        <p className="text-sm text-gray-500 mt-0.5">Chat with faculty, principal, and AI assistant</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4" style={{ height: 'calc(100vh - 220px)' }}>
        <div className="card lg:col-span-1 flex flex-col">
          <h3 className="font-semibold text-gray-700 text-sm mb-3">Channels</h3>
          <div className="space-y-1">
            {channels.map(ch => (
              <button
                key={ch}
                onClick={() => setActiveChannel(ch)}
                className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-left transition-all ${
                  activeChannel === ch ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Hash size={16} className={activeChannel === ch ? 'text-primary-500' : 'text-gray-400'} />
                {ch}
              </button>
            ))}
            <button className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-left text-gray-600 hover:bg-gray-50">
              <Bot size={16} className="text-gray-400" />
              AI Assistant
            </button>
          </div>

          <div className="mt-auto pt-4 border-t border-gray-100">
            <h3 className="font-semibold text-gray-700 text-xs mb-2">Quick Actions</h3>
            <div className="flex gap-2">
              <button className="btn-secondary text-xs px-2.5 py-1.5 flex-1"><Phone size={12} /> Call</button>
              <button className="btn-secondary text-xs px-2.5 py-1.5 flex-1"><Video size={12} /> Video</button>
            </div>
          </div>
        </div>

        <div className="card lg:col-span-3 flex flex-col">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
            <div className="flex items-center gap-2">
              <Hash size={18} className="text-primary-500" />
              <h3 className="font-semibold text-gray-900">{activeChannel}</h3>
            </div>
            <div className="flex gap-2">
              <button className="text-gray-400 hover:text-gray-600"><Phone size={18} /></button>
              <button className="text-gray-400 hover:text-gray-600"><Video size={18} /></button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 mb-3">
            {filtered.map(msg => (
              <div key={msg.id} className={`flex ${msg.isOrganizer ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] ${msg.isOrganizer ? 'order-2' : ''}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white ${
                      msg.isOrganizer ? 'gradient-bg' : 'bg-gray-400'
                    }`}>
                      {msg.sender.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <span className="text-xs font-medium text-gray-700">{msg.sender}</span>
                    <span className="text-[10px] text-gray-400">{msg.time}</span>
                  </div>
                  <div className={`px-3.5 py-2.5 rounded-xl text-sm ${
                    msg.isOrganizer
                      ? 'gradient-bg text-white rounded-br-sm'
                      : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                  }`}>
                    {msg.message}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2 pt-3 border-t border-gray-100">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={`Message #${activeChannel}...`}
              className="input-field flex-1"
            />
            <button className="btn-primary px-4"><Send size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
