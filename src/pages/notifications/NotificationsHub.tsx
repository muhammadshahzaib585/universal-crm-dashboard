import React from 'react';
import { Bell, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../store';
import { Button } from '../../components/ui/Button';

export function NotificationsHub() {
  const { notifications, markNotificationRead } = useStore();

  return (
    <div className="p-6 sm:p-8 max-w-4xl mx-auto space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Notifications</h1>
          <p className="text-sm text-slate-500 mt-1 font-semibold">Stay updated on your CRM activity.</p>
        </div>
        <Button variant="outline" className="shadow-sm">Mark All as Read</Button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm divide-y divide-slate-100 overflow-hidden">
        {notifications.map(notif => (
          <div key={notif.id} className={`p-4 flex gap-4 transition-colors ${notif.read ? 'bg-white opacity-60' : 'bg-slate-50 hover:bg-slate-100'}`}>
            <div className="flex-shrink-0 mt-1">
              {notif.type === 'task' ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Bell className="w-5 h-5 text-primary-500" />}
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-slate-900">{notif.title}</h4>
              <p className="text-sm text-slate-600 mt-1">{notif.message}</p>
              <span className="text-xs font-semibold text-slate-400 mt-2 block">{notif.time}</span>
            </div>
            {!notif.read && (
              <Button variant="outline" size="sm" onClick={() => markNotificationRead(notif.id)}>Mark Read</Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
