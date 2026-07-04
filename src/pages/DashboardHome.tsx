import React from 'react';
import { StatCard } from '../components/dashboard/StatCard';
import { RevenueChart } from '../components/dashboard/RevenueChart';
import { ActivityTimeline } from '../components/dashboard/ActivityTimeline';
import { mockStats } from '../data/mockData';
import { Button } from '../components/ui/Button';
import { Plus } from 'lucide-react';

import { useNavigate } from 'react-router-dom';

export function DashboardHome() {
  const navigate = useNavigate();

  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-[1400px] mx-auto space-y-8 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard Overview</h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">Here's what's happening with your business today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-white border-slate-200" onClick={() => navigate('/dashboard/reports')}>
            Export Report
          </Button>
          <Button className="shadow-md shadow-primary-600/20" onClick={() => navigate('/dashboard/leads/new')}>
            <Plus className="h-4 w-4 mr-2" /> New Deal
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {mockStats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            trend={stat.trend}
            trendUp={stat.trendUp}
          />
        ))}
      </div>
      
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <RevenueChart />
        <ActivityTimeline />
      </div>
    </div>
  );
}
