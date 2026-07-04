import React, { useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface Column<T> {
  header: string;
  accessorKey: keyof T | string;
  cell?: (item: T) => React.ReactNode;
  sortable?: boolean;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  onSort?: (key: string, direction: 'asc' | 'desc') => void;
  isLoading?: boolean;
}

export function DataTable<T extends { id: string | number }>({ data, columns, onSort, isLoading }: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string>('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [selectedIds, setSelectedIds] = useState<Set<string | number>>(new Set());

  const handleSort = (key: string) => {
    const isAsc = sortKey === key && sortDirection === 'asc';
    const newDir = isAsc ? 'desc' : 'asc';
    setSortKey(key);
    setSortDirection(newDir);
    if (onSort) onSort(key, newDir);
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === data.length && data.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(data.map(d => d.id)));
    }
  };

  const toggleSelect = (id: string | number) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedIds(newSet);
  };

  if (isLoading) {
    return (
      <div className="w-full animate-pulse space-y-4 py-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-14 bg-gray-100 rounded-md w-full"></div>
        ))}
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="w-full border border-gray-200 rounded-t-xl bg-white flex items-center justify-center py-20">
        <div className="text-center">
          <p className="text-sm font-medium text-gray-500">No results found matching your criteria.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto border border-gray-200 rounded-t-xl bg-white shadow-sm">
      <table className="w-full text-sm text-left text-gray-600">
        <thead className="text-xs text-slate-700 uppercase bg-slate-50 border-b border-gray-200">
          <tr>
            <th scope="col" className="p-4 w-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-primary-600 bg-white border-gray-300 rounded focus:ring-primary-500 cursor-pointer"
                  checked={selectedIds.size === data.length && data.length > 0}
                  onChange={toggleSelectAll}
                />
              </div>
            </th>
            {columns.map((col, idx) => (
              <th 
                key={idx} 
                scope="col" 
                className={cn("px-4 py-3.5 font-bold tracking-wider", col.sortable && "cursor-pointer select-none hover:bg-gray-100")}
                onClick={() => col.sortable && handleSort(col.accessorKey as string)}
              >
                <div className="flex items-center gap-1.5">
                  {col.header}
                  {col.sortable && (
                    <span className="text-gray-400">
                      {sortKey === col.accessorKey ? (
                        sortDirection === 'asc' ? <ArrowUp className="w-3.5 h-3.5 text-primary-600" /> : <ArrowDown className="w-3.5 h-3.5 text-primary-600" />
                      ) : (
                        <ArrowUpDown className="w-3.5 h-3.5 opacity-50" />
                      )}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {data.map((item) => (
            <tr key={item.id} className={cn("bg-white hover:bg-slate-50 transition-colors", selectedIds.has(item.id) && "bg-primary-50/40 hover:bg-primary-50/60")}>
              <td className="w-4 p-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-primary-600 bg-white border-gray-300 rounded focus:ring-primary-500 cursor-pointer"
                    checked={selectedIds.has(item.id)}
                    onChange={() => toggleSelect(item.id)}
                  />
                </div>
              </td>
              {columns.map((col, idx) => (
                <td key={idx} className="px-4 py-3.5 whitespace-nowrap">
                  {col.cell ? col.cell(item) : (item as any)[col.accessorKey]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
