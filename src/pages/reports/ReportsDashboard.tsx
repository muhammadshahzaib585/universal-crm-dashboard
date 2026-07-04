import React from 'react';
import { BarChart3, TrendingUp, Users, DollarSign } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/Card';

export function ReportsDashboard() {
  return (
    <div className="p-6 sm:p-8 max-w-[1400px] mx-auto space-y-6 font-sans">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Reports & Analytics</h1>
          <p className="text-sm text-slate-500 mt-1 font-semibold">Key performance indicators and sales trends.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">Total Revenue</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">$2.4M</h3>
              </div>
              <div className="p-3 bg-primary-50 rounded-lg">
                <DollarSign className="w-6 h-6 text-primary-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm font-medium text-green-600">
              <TrendingUp className="w-4 h-4 mr-1" /> +12.5% from last month
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">Active Customers</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">1,245</h3>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm font-medium text-green-600">
              <TrendingUp className="w-4 h-4 mr-1" /> +5.2% from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">New Leads</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">342</h3>
              </div>
              <div className="p-3 bg-amber-50 rounded-lg">
                <BarChart3 className="w-6 h-6 text-amber-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm font-medium text-amber-600">
              <TrendingUp className="w-4 h-4 mr-1" /> +2.1% from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">Conversion Rate</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">18.4%</h3>
              </div>
              <div className="p-3 bg-emerald-50 rounded-lg">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm font-medium text-green-600">
              <TrendingUp className="w-4 h-4 mr-1" /> +1.4% from last month
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <Card className="h-96 flex items-center justify-center border-dashed border-2">
          <p className="text-slate-400 font-medium">Revenue Growth Chart Area</p>
        </Card>
        <Card className="h-96 flex items-center justify-center border-dashed border-2">
          <p className="text-slate-400 font-medium">Leads by Source Chart Area</p>
        </Card>
      </div>
    </div>
  );
}
