import { useState } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

const botResponses = {
  'budget': 'To request a budget, go to Budget & Finance > Click "Request Additional Budget" > Fill in the reason and projected cost > Submit for faculty approval.',
  'approval': 'You can check approval status in Permissions & Documents. Each document shows a real-time approval flow: Submitted -> Faculty -> Principal.',
  'event': 'To create a new event: Go to Events & Activities > Click "Create New Event" > Fill in details like name, date, venue, budget > Submit for faculty approval.',
  'sponsor': 'Manage sponsors in Sponsorships & Guests. Add new sponsors with company details, contact info, and deal amount. Track status as Invited/Confirmed/Declined.',
  'report': 'Post-event reports are auto-generated in Reports & Analytics. They include attendance, budget spent, feedback scores, and photos. Faculty/Principal can download them.',
  'help': 'I can help with: Budget requests, Approval status, Creating events, Managing sponsors, Generating reports, Team management, and Document uploads.',
};

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I'm CampusVerse Assistant. How can I help you today?", isBot: true },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { id: Date.now(), text: input, isBot: false };
    setMessages(prev => [...prev, userMsg]);

    const lower = input.toLowerCase();
    let response = "I'm not sure about that. Try asking about: budget, approval, events, sponsors, or reports.";
    for (const [key, val] of Object.entries(botResponses)) {
      if (lower.includes(key)) {
        response = val;
        break;
      }
    }
    setTimeout(() => {
      setMessages(prev => [...prev, { id: Date.now() + 1, text: response, isBot: true }]);
    }, 500);
    setInput('');
  };

  return (
    <>
      {open && (
        <div className="fixed bottom-20 right-4 sm:right-6 w-[340px] sm:w-[380px] bg-white rounded-2xl shadow-2xl border border-gray-100 z-[100] flex flex-col overflow-hidden" style={{ height: '480px' }}>
          <div className="gradient-bg px-4 py-3 flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <Bot size={20} />
              <div>
                <p className="text-sm font-semibold">CampusVerse Assistant</p>
                <p className="text-[10px] text-white/70">Always online</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="hover:bg-white/20 p-1 rounded">
              <X size={18} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[80%] px-3 py-2 rounded-xl text-sm ${
                  msg.isBot
                    ? 'bg-gray-100 text-gray-800 rounded-bl-sm'
                    : 'gradient-bg text-white rounded-br-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 border-t border-gray-100">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Ask about budget, events, approvals..."
                className="input-field flex-1 text-sm"
              />
              <button onClick={handleSend} className="btn-primary px-3">
                <Send size={16} />
              </button>
            </div>
            <div className="flex gap-1.5 mt-2 flex-wrap">
              {['Budget', 'Approval', 'Event', 'Help'].map(q => (
                <button
                  key={q}
                  onClick={() => { setInput(q.toLowerCase()); }}
                  className="text-[11px] px-2 py-1 bg-gray-50 text-gray-600 rounded-full hover:bg-gray-100 border border-gray-100"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-4 right-4 sm:right-6 w-14 h-14 gradient-bg text-white rounded-full shadow-xl flex items-center justify-center z-[100] hover:shadow-2xl transition-all hover:scale-105"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </>
  );
}
