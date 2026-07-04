import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, MoreVertical } from 'lucide-react';
import { useStore } from '../../store';
import { Button } from '../../components/ui/Button';

const COLUMNS = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'review', title: 'Review' },
  { id: 'done', title: 'Done' }
] as const;

export function TaskBoard() {
  const navigate = useNavigate();
  const { tasks, updateTaskStatus } = useStore();

  return (
    <div className="p-6 sm:p-8 h-[calc(100vh-64px)] flex flex-col font-sans">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Tasks Kanban</h1>
          <p className="text-sm text-slate-500 mt-1 font-semibold">Manage your team's workflow.</p>
        </div>
        <Button className="shadow-sm" onClick={() => navigate('/dashboard/tasks/new')}><Plus className="w-4 h-4 mr-2" /> Add Task</Button>
      </div>

      <div className="flex-1 flex gap-6 overflow-x-auto pb-4">
        {COLUMNS.map(col => {
          const colTasks = tasks.filter(t => t.status === col.id);
          return (
            <div key={col.id} className="flex-shrink-0 w-80 bg-slate-50/50 rounded-xl border border-slate-200 flex flex-col">
              <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50 rounded-t-xl">
                <h3 className="font-bold text-slate-700">{col.title} <span className="ml-2 text-xs bg-white text-slate-500 px-2 py-0.5 rounded-full border border-slate-200">{colTasks.length}</span></h3>
              </div>
              <div className="p-4 flex-1 space-y-4 overflow-y-auto">
                {colTasks.map(task => (
                  <div key={task.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <span className={`text-xs font-bold px-2 py-1 rounded-md ${task.priority === 'high' ? 'bg-red-100 text-red-700' : task.priority === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                        {task.priority.toUpperCase()}
                      </span>
                      <select 
                        className="text-xs bg-transparent text-slate-500 font-semibold border-none outline-none cursor-pointer focus:ring-0"
                        value={task.status}
                        onChange={(e) => updateTaskStatus(task.id, e.target.value as any)}
                      >
                        {COLUMNS.map(c => <option key={c.id} value={c.id}>Move to {c.title}</option>)}
                      </select>
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm mb-1.5">{task.title}</h4>
                    <p className="text-xs text-slate-500 mb-4 line-clamp-2 leading-relaxed">{task.description}</p>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-auto">
                      <div className="text-xs font-semibold text-slate-400">{task.dueDate}</div>
                      <div className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md truncate max-w-[120px]">{task.assignee}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
