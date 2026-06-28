import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, MapPin, Users } from 'lucide-react';
import { events } from '../../data/mockData';

export default function AdminCalendar() {
  const [viewMode, setViewMode] = useState('list');
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const [currentMonth, setCurrentMonth] = useState(5);

  const statusColors = { upcoming: 'border-l-blue-500 bg-blue-50/30', ongoing: 'border-l-yellow-500 bg-yellow-50/30', completed: 'border-l-green-500 bg-green-50/30' };
  const dotColors = { upcoming: 'bg-blue-500', ongoing: 'bg-yellow-500', completed: 'bg-green-500' };

  const getDaysInMonth = (month) => new Date(2026, month + 1, 0).getDate();
  const getFirstDay = (month) => new Date(2026, month, 1).getDay();

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDay(currentMonth);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDay }, (_, i) => i);

  const getEventsForDay = (day) => {
    const dateStr = `2026-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(e => e.date === dateStr);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Event Calendar</h1>
          <p className="text-sm text-gray-500 mt-0.5">Cross-department event view</p>
        </div>
        <div className="flex gap-2">
          {['calendar', 'list'].map(v => (
            <button
              key={v}
              onClick={() => setViewMode(v)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize transition-all ${
                viewMode === v ? 'gradient-bg text-white' : 'bg-white text-gray-600 border border-gray-100'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {viewMode === 'calendar' && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <button onClick={() => setCurrentMonth(m => Math.max(0, m - 1))} className="p-2 hover:bg-gray-100 rounded-lg">
              <ChevronLeft size={20} />
            </button>
            <h2 className="text-lg font-semibold text-gray-900">{months[currentMonth]} 2026</h2>
            <button onClick={() => setCurrentMonth(m => Math.min(11, m + 1))} className="p-2 hover:bg-gray-100 rounded-lg">
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-px bg-gray-100 rounded-xl overflow-hidden">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <div key={d} className="bg-gray-50 text-center py-2 text-xs font-medium text-gray-500">{d}</div>
            ))}
            {blanks.map(i => (
              <div key={`blank-${i}`} className="bg-white p-2 min-h-[80px]" />
            ))}
            {days.map(day => {
              const dayEvents = getEventsForDay(day);
              const isToday = currentMonth === 5 && day === 28;
              return (
                <div key={day} className={`bg-white p-2 min-h-[80px] ${isToday ? 'ring-2 ring-primary-500 ring-inset' : ''}`}>
                  <span className={`text-xs font-medium ${isToday ? 'text-primary-600' : 'text-gray-700'}`}>{day}</span>
                  {dayEvents.map(e => (
                    <div key={e.id} className={`mt-1 text-[10px] px-1.5 py-0.5 rounded ${dotColors[e.status]} text-white truncate`}>
                      {e.name}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {viewMode === 'list' && (
        <div className="space-y-3">
          {events.sort((a, b) => new Date(a.date) - new Date(b.date)).map(event => (
            <div key={event.id} className={`card border-l-4 ${statusColors[event.status]}`}>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`w-2 h-2 rounded-full ${dotColors[event.status]}`} />
                    <span className="text-xs text-gray-400 capitalize">{event.status}</span>
                    <span className="badge badge-info">{event.category}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900">{event.name}</h3>
                  <div className="flex items-center gap-4 mt-1.5 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                    <span className="flex items-center gap-1"><MapPin size={14} /> {event.venue}</span>
                    <span className="flex items-center gap-1"><Users size={14} /> {event.participants}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">₹{event.budget.toLocaleString()}</p>
                    <p className="text-xs text-gray-400">Budget</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
