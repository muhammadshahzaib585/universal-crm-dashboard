import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardContent } from '../../components/ui/Card';
import { useStore } from '../../store';

export function AddLead() {
  const navigate = useNavigate();
  const { addLead } = useStore();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    addLead({
      name: fd.get('name') as string,
      company: fd.get('company') as string,
      email: fd.get('email') as string,
      phone: fd.get('phone') as string,
      dealValue: Number(fd.get('dealValue')) || 0,
      expectedClose: fd.get('expectedClose') as string || new Date().toISOString().split('T')[0],
      status: fd.get('status') as string || 'New',
      source: fd.get('source') as string || 'Web',
      assignedRep: fd.get('rep') as string || 'Alex Morgan',
    });
    navigate('/dashboard/leads');
  };

  return (
    <div className="p-6 sm:p-8 max-w-4xl mx-auto space-y-6 font-sans">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Add New Lead</h1>
          <p className="text-sm text-slate-500 mt-1 font-semibold">Capture a new lead in your pipeline.</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8">
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 border-b border-gray-100 pb-2">Lead Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Lead Name</label>
                  <Input name="name" placeholder="John Smith" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Company</label>
                  <Input name="company" placeholder="TechFlow Inc." required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
                  <Input name="email" type="email" placeholder="john@techflow.io" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                  <Input name="phone" placeholder="(555) 123-4567" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 border-b border-gray-100 pb-2">Deal Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Deal Value ($)</label>
                  <Input name="dealValue" type="number" placeholder="50000" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Expected Close Date</label>
                  <Input name="expectedClose" type="date" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Status</label>
                  <select name="status" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 font-medium text-gray-700 shadow-sm transition-colors cursor-pointer">
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="qualified">Qualified</option>
                    <option value="proposal">Proposal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Source</label>
                  <select name="source" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 font-medium text-gray-700 shadow-sm transition-colors cursor-pointer">
                    <option value="web">Web</option>
                    <option value="referral">Referral</option>
                    <option value="cold_call">Cold Call</option>
                    <option value="event">Event</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 border-b border-gray-100 pb-2">Assignment & Notes</h3>
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Assigned Representative</label>
                  <select name="rep" className="w-full max-w-md rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 font-medium text-gray-700 shadow-sm transition-colors cursor-pointer">
                    <option value="alex">Alex Morgan</option>
                    <option value="sarah">Sarah Jenkins</option>
                    <option value="mike">Mike Ross</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Notes</label>
                  <textarea 
                    name="notes"
                    rows={4}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 font-medium text-gray-700 shadow-sm transition-colors resize-y"
                    placeholder="Add any initial notes about this lead..."
                  ></textarea>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <Button type="button" variant="outline" onClick={() => navigate('/dashboard/leads')}>
                Cancel
              </Button>
              <Button type="submit">
                Save Lead
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
