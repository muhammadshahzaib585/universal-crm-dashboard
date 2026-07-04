import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Video, Calendar as CalendarIcon, Clock, Users } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { useStore } from '../../store';

export function MeetingsList() {
  const navigate = useNavigate();
  const { meetings } = useStore();

  return (
    <div className="p-6 sm:p-8 max-w-[1400px] mx-auto space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Meetings</h1>
          <p className="text-sm text-slate-500 mt-1 font-semibold">Manage your scheduled calls and appointments.</p>
        </div>
        <Button className="shadow-sm font-bold" onClick={() => navigate('/dashboard/meetings/new')}><Plus className="w-4 h-4 mr-2" /> Schedule Meeting</Button>
      </div>

      <div className="space-y-4">
        {meetings.map((meeting) => (
          <div key={meeting.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary-50 rounded-lg">
                <Video className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">{meeting.title}</h3>
                <div className="flex flex-wrap items-center gap-4 mt-2 text-sm font-medium text-slate-500">
                  <span className="flex items-center"><CalendarIcon className="w-4 h-4 mr-1.5" /> {meeting.date}</span>
                  <span className="flex items-center"><Clock className="w-4 h-4 mr-1.5" /> {meeting.time} ({meeting.duration})</span>
                  <span className="flex items-center"><Users className="w-4 h-4 mr-1.5" /> {meeting.attendees.join(', ')}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 text-xs font-bold rounded-md ${meeting.status === 'upcoming' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                {meeting.status.toUpperCase()}
              </span>
              <Button variant="outline" size="sm">Join Call</Button>
            </div>
          </div>
        ))}
        {meetings.length === 0 && (
          <div className="p-12 text-center text-slate-500 font-medium">No meetings scheduled.</div>
        )}
      </div>
    </div>
  );
}
