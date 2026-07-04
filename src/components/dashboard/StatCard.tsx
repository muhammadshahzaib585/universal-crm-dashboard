import React from 'react';
import { Card, CardContent } from '../ui/Card';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '../../lib/utils';

interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  trendUp: boolean | null;
}

export function StatCard({ title, value, trend, trendUp }: StatCardProps) {
  return (
    <Card className="transition-all hover:shadow-md hover:-translate-y-0.5 duration-200">
      <CardContent className="p-6">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className="mt-2 flex items-baseline gap-2">
          <p className="text-3xl font-bold tracking-tight text-gray-900">{value}</p>
          <div
            className={cn(
              'flex items-center text-sm font-medium rounded-full px-2 py-0.5',
              trendUp === true && 'text-green-700 bg-green-50',
              trendUp === false && 'text-red-700 bg-red-50',
              trendUp === null && 'text-gray-600 bg-gray-100'
            )}
          >
            {trendUp === true && <TrendingUp className="mr-1 h-3.5 w-3.5" />}
            {trendUp === false && <TrendingDown className="mr-1 h-3.5 w-3.5" />}
            {trendUp === null && <Minus className="mr-1 h-3.5 w-3.5" />}
            {trend}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
