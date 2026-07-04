import React from 'react';
import { Filter, X } from 'lucide-react';

interface FilterOption {
  label: string;
  value: string;
}

interface FilterBarProps {
  statusOptions: FilterOption[];
  repOptions?: FilterOption[];
  onStatusChange: (status: string) => void;
  onRepChange?: (rep: string) => void;
  activeStatus: string;
  activeRep?: string;
  onClear: () => void;
}

export function FilterBar({ statusOptions, repOptions, onStatusChange, onRepChange, activeStatus, activeRep, onClear }: FilterBarProps) {
  const hasActiveFilters = activeStatus !== 'all' || (activeRep && activeRep !== 'all');

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center w-full">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <Filter className="w-4 h-4 text-slate-500" />
        Filters:
      </div>
      
      <div className="flex flex-wrap gap-3 items-center w-full">
        <select 
          className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block p-2 px-3 shadow-sm font-medium cursor-pointer"
          value={activeStatus}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="all">All Statuses</option>
          {statusOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>

        {repOptions && onRepChange && (
          <select 
            className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block p-2 px-3 shadow-sm font-medium cursor-pointer"
            value={activeRep || 'all'}
            onChange={(e) => onRepChange(e.target.value)}
          >
            <option value="all">All Reps</option>
            {repOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        )}

        {hasActiveFilters && (
          <button 
            onClick={onClear}
            className="text-xs flex items-center gap-1.5 text-red-600 hover:text-red-700 font-bold px-2.5 py-1.5 rounded-md hover:bg-red-50 transition-colors"
          >
            <X className="w-3.5 h-3.5" /> Clear Filters
          </button>
        )}
      </div>
    </div>
  );
}
