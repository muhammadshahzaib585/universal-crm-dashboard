import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { DataTable, type Column } from '../../components/ui/DataTable';
import { SearchBar } from '../../components/ui/SearchBar';
import { FilterBar } from '../../components/ui/FilterBar';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { ActionButtons } from '../../components/ui/ActionButtons';
import { Pagination } from '../../components/ui/Pagination';
import { useStore } from '../../store';

export function LeadManagement() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [repFilter, setRepFilter] = useState('all');
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;
  const { leads, deleteLead } = useStore();

  const filteredData = useMemo(() => {
    return leads.filter(l => {
      const matchesSearch = l.name.toLowerCase().includes(search.toLowerCase()) || 
                            l.company.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'all' || l.status.toLowerCase() === statusFilter.toLowerCase();
      const matchesRep = repFilter === 'all' || l.assignedRep === repFilter;
      return matchesSearch && matchesStatus && matchesRep;
    });
  }, [search, statusFilter, repFilter]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
  };

  const columns: Column<typeof leads[0]>[] = [
    {
      header: 'Lead Name',
      accessorKey: 'name',
      sortable: true,
      cell: (item) => (
        <div>
          <div className="font-bold text-slate-900">{item.name}</div>
          <div className="text-xs font-semibold text-slate-500 mt-0.5">{item.email}</div>
        </div>
      )
    },
    { header: 'Company', accessorKey: 'company', sortable: true },
    { 
      header: 'Deal Value', 
      accessorKey: 'dealValue', 
      sortable: true,
      cell: (item) => <span className="font-bold text-slate-700">{formatCurrency(item.dealValue)}</span>
    },
    { 
      header: 'Status', 
      accessorKey: 'status',
      cell: (item) => <StatusBadge status={item.status} />
    },
    { header: 'Assigned Rep', accessorKey: 'assignedRep', sortable: true },
    { header: 'Expected Close', accessorKey: 'expectedClose', sortable: true },
    {
      header: 'Actions',
      accessorKey: 'actions',
      cell: (item) => (
        <ActionButtons 
          onEdit={() => navigate(`/dashboard/leads/${item.id}/edit`)}
          onDelete={() => deleteLead(item.id)}
        />
      )
    }
  ];

  const reps = Array.from(new Set(leads.map(l => l.assignedRep))).map(rep => ({ label: rep, value: rep }));

  return (
    <div className="p-6 sm:p-8 max-w-[1400px] mx-auto space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Lead Management</h1>
          <p className="text-sm text-slate-500 mt-1 font-semibold">Track and manage your sales pipeline.</p>
        </div>
        <Button onClick={() => navigate('/dashboard/leads/new')} className="shadow-sm font-bold">
          <Plus className="w-4 h-4 mr-2" /> Add Lead
        </Button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <SearchBar value={search} onChange={setSearch} placeholder="Search leads..." />
        <FilterBar 
          statusOptions={[
            { label: 'New', value: 'new' },
            { label: 'Contacted', value: 'contacted' },
            { label: 'Qualified', value: 'qualified' },
            { label: 'Proposal', value: 'proposal' },
            { label: 'Won', value: 'won' },
            { label: 'Lost', value: 'lost' },
          ]}
          repOptions={reps}
          activeStatus={statusFilter}
          activeRep={repFilter}
          onStatusChange={(val) => { setStatusFilter(val); setPage(1); }}
          onRepChange={(val) => { setRepFilter(val); setPage(1); }}
          onClear={() => { setStatusFilter('all'); setRepFilter('all'); setSearch(''); setPage(1); }}
        />
      </div>

      <div>
        <DataTable data={paginatedData} columns={columns} />
        <Pagination 
          currentPage={page} 
          totalPages={totalPages} 
          totalItems={filteredData.length} 
          itemsPerPage={itemsPerPage} 
          onPageChange={setPage} 
        />
      </div>
    </div>
  );
}
