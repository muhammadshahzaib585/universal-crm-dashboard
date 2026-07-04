import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export function CalendarView() {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  // Mocking July 2026 month view
  const dates = Array.from({ length: 35 }, (_, i) => i - 2); 

  return (
    <div className="p-6 sm:p-8 h-full flex flex-col font-sans">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Calendar</h1>
          <p className="text-sm text-slate-500 mt-1 font-semibold">View schedule for July 2026.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm"><ChevronLeft className="w-4 h-4" /></Button>
          <span className="font-bold text-slate-700 px-4">July 2026</span>
          <Button variant="outline" size="sm"><ChevronRight className="w-4 h-4" /></Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex-1 flex flex-col overflow-hidden">
        <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50">
          {days.map(day => (
            <div key={day} className="py-3 text-center text-sm font-bold text-slate-600 border-r border-slate-200 last:border-0">{day}</div>
          ))}
        </div>
        <div className="flex-1 grid grid-cols-7 grid-rows-5">
          {dates.map((date, idx) => {
            const isCurrentMonth = date > 0 && date <= 31;
            const isToday = date === 4; // Mock today
            return (
              <div key={idx} className={`border-r border-b border-slate-200 p-2 min-h-[100px] ${!isCurrentMonth ? 'bg-slate-50/50' : 'bg-white'}`}>
                <div className={`text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full ${isToday ? 'bg-primary-600 text-white' : isCurrentMonth ? 'text-slate-700' : 'text-slate-400'}`}>
                  {date > 0 ? (date > 31 ? date - 31 : date) : date + 30}
                </div>
                {/* Mock Event */}
                {date === 15 && (
                  <div className="mt-1 text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded truncate font-medium">
                    10:00 AM Roadmap
                  </div>
                )}
                {date === 16 && (
                  <div className="mt-1 text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded truncate font-medium">
                    2:00 PM TechFlow
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
