import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { mockActivityTimeline } from '../../data/mockData';
import { CheckCircle2, Calendar, Target, Briefcase } from 'lucide-react';
import { cn } from '../../lib/utils';

const iconMap = {
  deal: Briefcase,
  meeting: Calendar,
  lead: Target,
  task: CheckCircle2,
};

const colorMap = {
  deal: 'text-blue-600 bg-blue-100',
  meeting: 'text-purple-600 bg-purple-100',
  lead: 'text-amber-600 bg-amber-100',
  task: 'text-green-600 bg-green-100',
};

export function ActivityTimeline() {
  return (
    <Card className="col-span-full lg:col-span-1 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-bold text-slate-800">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flow-root mt-4">
          <ul role="list" className="-mb-8">
            {mockActivityTimeline.map((activity, activityIdx) => {
              const Icon = iconMap[activity.type as keyof typeof iconMap];
              return (
                <li key={activity.id}>
                  <div className="relative pb-8">
                    {activityIdx !== mockActivityTimeline.length - 1 ? (
                      <span className="absolute left-5 top-5 -ml-px h-full w-0.5 bg-gray-100" aria-hidden="true" />
                    ) : null}
                    <div className="relative flex items-start space-x-3">
                      <div className={cn('relative px-1 transition-transform hover:scale-110')}>
                        <div className={cn('flex h-8 w-8 items-center justify-center rounded-full ring-8 ring-white', colorMap[activity.type as keyof typeof colorMap])}>
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>
                      <div className="min-w-0 flex-1 pt-1.5">
                        <div className="text-sm text-gray-500">
                          <span className="font-semibold text-gray-900 mr-1">
                            {activity.user}
                          </span>
                          {activity.title}
                        </div>
                        <p className="mt-1 text-sm text-gray-700 bg-gray-50 p-2.5 rounded-lg border border-gray-100">{activity.description}</p>
                        <div className="mt-2 flex text-xs font-medium text-gray-400 space-x-2">
                          <span>{activity.date}</span>
                          <span>&middot;</span>
                          <span>{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
