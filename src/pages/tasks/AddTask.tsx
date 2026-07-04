import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardContent } from '../../components/ui/Card';
import { useStore } from '../../store';

export function AddTask() {
  const navigate = useNavigate();
  const { addTask } = useStore();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    addTask({
      title: fd.get('title') as string,
      description: fd.get('description') as string,
      status: fd.get('status') as any || 'todo',
      priority: fd.get('priority') as any || 'medium',
      assignee: fd.get('assignee') as string,
      dueDate: fd.get('dueDate') as string,
    });
    navigate('/dashboard/tasks');
  };

  return (
    <div className="p-6 sm:p-8 max-w-3xl mx-auto space-y-6 font-sans">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Add New Task</h1>
        </div>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Task Title</label>
              <Input name="title" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
              <textarea 
                name="description" 
                rows={3} 
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 font-medium text-gray-700 shadow-sm transition-colors resize-y" 
                required
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Status</label>
                <select name="status" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm">
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="review">Review</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Priority</label>
                <select name="priority" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm">
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Assignee</label>
                <Input name="assignee" placeholder="e.g. Alex Morgan" required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Due Date</label>
                <Input name="dueDate" type="date" required />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => navigate('/dashboard/tasks')}>Cancel</Button>
              <Button type="submit">Create Task</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
