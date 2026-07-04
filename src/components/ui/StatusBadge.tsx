import React from 'react';
import { cn } from '../../lib/utils';

interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: string;
}

export function StatusBadge({ status, className, ...props }: StatusBadgeProps) {
  let colorClass = 'bg-gray-100 text-gray-800'; // fallback
  const s = status.toLowerCase();
  
  if (s === 'active' || s === 'qualified') colorClass = 'bg-teal-100 text-teal-800';
  else if (s === 'inactive' || s === 'new') colorClass = 'bg-slate-100 text-slate-800';
  else if (s === 'churned' || s === 'lost') colorClass = 'bg-rose-100 text-rose-800';
  else if (s === 'contacted') colorClass = 'bg-amber-100 text-amber-800';
  else if (s === 'proposal') colorClass = 'bg-indigo-100 text-indigo-800';
  else if (s === 'won') colorClass = 'bg-green-100 text-green-800';

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        colorClass,
        className
      )}
      {...props}
    >
      {status}
    </span>
  );
}
