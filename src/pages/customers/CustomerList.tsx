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

export function CustomerList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;
  const { customers, deleteCustomer } = useStore();

  const filteredData = useMemo(() => {
    return customers.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || 
                            c.company.toLowerCase().includes(search.toLowerCase()) ||
                            c.email.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'all' || c.status.toLowerCase() === statusFilter.toLowerCase();
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const columns: Column<typeof customers[0]>[] = [
    {
      header: 'Customer',
      accessorKey: 'name',
      sortable: true,
      cell: (item) => (
        <div className="flex items-center gap-3">
          <img src={item.avatar} alt="" className="w-9 h-9 rounded-full bg-slate-100 ring-2 ring-white shadow-sm" />
          <div>
            <div className="font-bold text-slate-900">{item.name}</div>
            <div className="text-xs font-medium text-slate-500">{item.email}</div>
          </div>
        </div>
      )
    },
    { header: 'Company', accessorKey: 'company', sortable: true },
    { header: 'Industry', accessorKey: 'industry', sortable: true },
    { 
      header: 'Status', 
      accessorKey: 'status',
      cell: (item) => <StatusBadge status={item.status} />
    },
    {
      header: 'Actions',
      accessorKey: 'actions',
      cell: (item) => (
        <ActionButtons 
          onView={() => navigate(`/dashboard/customers/${item.id}`)}
          onEdit={() => navigate(`/dashboard/customers/${item.id}/edit`)}
          onDelete={() => deleteCustomer(item.id)}
        />
      )
    }
  ];

  return (
    <div className="p-6 sm:p-8 max-w-[1400px] mx-auto space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Customers</h1>
          <p className="text-sm text-slate-500 mt-1 font-semibold">Manage your customer relationships and data.</p>
        </div>
        <Button onClick={() => navigate('/dashboard/customers/new')} className="shadow-sm font-bold">
          <Plus className="w-4 h-4 mr-2" /> Add Customer
        </Button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <SearchBar value={search} onChange={setSearch} placeholder="Search customers..." />
        <FilterBar 
          statusOptions={[
            { label: 'Active', value: 'active' },
            { label: 'Inactive', value: 'inactive' },
            { label: 'Churned', value: 'churned' },
          ]}
          activeStatus={statusFilter}
          onStatusChange={(val) => { setStatusFilter(val); setPage(1); }}
          onClear={() => { setStatusFilter('all'); setSearch(''); setPage(1); }}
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
