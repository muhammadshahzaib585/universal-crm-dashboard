import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { DataTable, type Column } from '../../components/ui/DataTable';
import { SearchBar } from '../../components/ui/SearchBar';
import { ActionButtons } from '../../components/ui/ActionButtons';
import { Pagination } from '../../components/ui/Pagination';
import { useStore } from '../../store';

export function EmployeeDirectory() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;
  const { employees, deleteEmployee } = useStore();

  const filteredData = employees.filter(e => 
    e.name.toLowerCase().includes(search.toLowerCase()) || 
    e.department.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const columns: Column<typeof employees[0]>[] = [
    {
      header: 'Employee',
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
    { header: 'Role', accessorKey: 'role', sortable: true },
    { header: 'Department', accessorKey: 'department', sortable: true },
    { header: 'Status', accessorKey: 'status' },
    {
      header: 'Actions',
      accessorKey: 'actions',
      cell: (item) => (
        <ActionButtons 
          onEdit={() => navigate(`/dashboard/employees/${item.id}/edit`)}
          onDelete={() => deleteEmployee(item.id)}
        />
      )
    }
  ];

  return (
    <div className="p-6 sm:p-8 max-w-[1400px] mx-auto space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Employee Directory</h1>
          <p className="text-sm text-slate-500 mt-1 font-semibold">Manage your internal team members.</p>
        </div>
        <Button onClick={() => navigate('/dashboard/employees/new')} className="shadow-sm font-bold">
          <Plus className="w-4 h-4 mr-2" /> Add Employee
        </Button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <SearchBar value={search} onChange={setSearch} placeholder="Search employees..." />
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
