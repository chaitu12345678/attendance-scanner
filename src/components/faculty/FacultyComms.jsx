import { useState } from 'react';
import { Send, Phone, Video, Hash, MessageSquare } from 'lucide-react';
import { chatMessages, forums } from '../../data/mockData';

export default function FacultyComms() {
  const [activeChat, setActiveChat] = useState('Tech Innovators Forum');
  const [input, setInput] = useState('');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Communication</h1>
        <p className="text-sm text-gray-500 mt-0.5">Chat with organizers and provide instant feedback</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4" style={{ height: 'calc(100vh - 220px)' }}>
        <div className="card lg:col-span-1 flex flex-col">
          <h3 className="font-semibold text-gray-700 text-sm mb-3">Forums</h3>
          <div className="space-y-1">
            {forums.map(f => (
              <button
                key={f.id}
                onClick={() => setActiveChat(f.name)}
                className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-left transition-all ${
                  activeChat === f.name ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <div className="w-7 h-7 gradient-bg rounded-full flex items-center justify-center text-[10px] text-white font-bold shrink-0">
                  {f.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <span className="truncate">{f.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="card lg:col-span-3 flex flex-col">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center text-white text-xs font-bold">
                {activeChat.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm">{activeChat}</h3>
                <p className="text-[10px] text-gray-400">Online</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="text-gray-400 hover:text-gray-600"><Phone size={18} /></button>
              <button className="text-gray-400 hover:text-gray-600"><Video size={18} /></button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 mb-3">
            {chatMessages.slice(0, 4).map(msg => (
              <div key={msg.id} className={`flex ${!msg.isOrganizer ? 'justify-end' : 'justify-start'}`}>
                <div className="max-w-[70%]">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-gray-700">{msg.sender}</span>
                    <span className="text-[10px] text-gray-400">{msg.time}</span>
                  </div>
                  <div className={`px-3.5 py-2.5 rounded-xl text-sm ${
                    !msg.isOrganizer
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
              placeholder="Type your message..."
              className="input-field flex-1"
            />
            <button className="btn-primary px-4"><Send size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
