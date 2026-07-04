import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardContent } from '../../components/ui/Card';
import { useStore } from '../../store';

export function EditCustomer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { customers, updateCustomer } = useStore();
  const customer = customers.find(c => c.id === Number(id));

  useEffect(() => {
    if (!customer) navigate('/dashboard/customers');
  }, [customer, navigate]);

  if (!customer) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    updateCustomer(customer.id, {
      name: fd.get('name') as string,
      company: fd.get('company') as string,
      email: fd.get('email') as string,
      phone: fd.get('phone') as string,
      industry: fd.get('industry') as string,
      status: fd.get('status') as string,
      assignedRep: fd.get('rep') as string,
    });
    navigate('/dashboard/customers');
  };

  return (
    <div className="p-6 sm:p-8 max-w-4xl mx-auto space-y-6 font-sans">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Edit Customer</h1>
        </div>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8">
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 border-b border-gray-100 pb-2">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                  <Input name="name" defaultValue={customer.name} required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Company</label>
                  <Input name="company" defaultValue={customer.company} required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
                  <Input name="email" type="email" defaultValue={customer.email} required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                  <Input name="phone" defaultValue={customer.phone} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Industry</label>
                  <select name="industry" defaultValue={customer.industry} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm">
                    <option value="Technology">Technology</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Finance">Finance</option>
                    <option value="Retail">Retail</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Status</label>
                  <select name="status" defaultValue={customer.status.toLowerCase()} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="churned">Churned</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 border-b border-gray-100 pb-2">Additional Details</h3>
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Assigned Representative</label>
                  <select name="rep" defaultValue={customer.assignedRep} className="w-full max-w-md rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm">
                    <option value="Alex Morgan">Alex Morgan</option>
                    <option value="Sarah Jenkins">Sarah Jenkins</option>
                    <option value="Mike Ross">Mike Ross</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <Button type="button" variant="outline" onClick={() => navigate('/dashboard/customers')}>Cancel</Button>
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
