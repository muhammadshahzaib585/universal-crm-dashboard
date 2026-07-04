import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardContent } from '../../components/ui/Card';
import { useStore } from '../../store';

export function AddMeeting() {
  const navigate = useNavigate();
  const { addMeeting } = useStore();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const attendeesStr = fd.get('attendees') as string;
    
    addMeeting({
      title: fd.get('title') as string,
      date: fd.get('date') as string,
      time: fd.get('time') as string,
      duration: fd.get('duration') as string,
      type: fd.get('type') as any || 'internal',
      status: 'upcoming',
      attendees: attendeesStr.split(',').map(a => a.trim()).filter(Boolean),
    });
    navigate('/dashboard/meetings');
  };

  return (
    <div className="p-6 sm:p-8 max-w-3xl mx-auto space-y-6 font-sans">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Schedule Meeting</h1>
        </div>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Meeting Title</label>
              <Input name="title" placeholder="e.g. Q3 Roadmap Review" required />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Date</label>
                <Input name="date" type="date" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Time</label>
                <Input name="time" type="time" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Duration</label>
                <select name="duration" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm">
                  <option value="15m">15 minutes</option>
                  <option value="30m">30 minutes</option>
                  <option value="45m">45 minutes</option>
                  <option value="60m">1 hour</option>
                  <option value="90m">1.5 hours</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Meeting Type</label>
                <select name="type" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm">
                  <option value="internal">Internal Sync</option>
                  <option value="client">Client Call</option>
                  <option value="interview">Interview</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Attendees (Comma separated)</label>
              <Input name="attendees" placeholder="e.g. Alex Morgan, Sarah Jenkins" required />
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => navigate('/dashboard/meetings')}>Cancel</Button>
              <Button type="submit">Schedule Meeting</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
