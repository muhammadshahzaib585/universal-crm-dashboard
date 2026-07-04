import React from 'react';
import { Save } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export function SettingsPage() {
  return (
    <div className="p-6 sm:p-8 max-w-4xl mx-auto space-y-6 font-sans">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Settings</h1>
        <p className="text-sm text-slate-500 mt-1 font-semibold">Manage your account preferences and configurations.</p>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8 space-y-8">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 border-b border-gray-100 pb-2">Profile Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                <Input defaultValue="Admin User" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
                <Input type="email" defaultValue="admin@universal-crm.com" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 border-b border-gray-100 pb-2">Preferences</h3>
            <div className="grid grid-cols-1 gap-4">
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-primary-600 focus:ring-primary-500" />
                <span className="text-sm font-medium text-slate-700">Enable Desktop Notifications</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-primary-600 focus:ring-primary-500" />
                <span className="text-sm font-medium text-slate-700">Receive Weekly Summary Emails</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 rounded text-primary-600 focus:ring-primary-500" />
                <span className="text-sm font-medium text-slate-700">Dark Mode (Beta)</span>
              </label>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <Button><Save className="w-4 h-4 mr-2" /> Save Changes</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
