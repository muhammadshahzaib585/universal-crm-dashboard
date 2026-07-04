import { create } from 'zustand';
import { 
  mockCustomers, 
  mockLeads, 
  mockNotifications, 
  mockActivityTimeline 
} from '../data/mockData';

export type Customer = typeof mockCustomers[0];
export type Lead = typeof mockLeads[0];

export interface Employee {
  id: number;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  status: 'Active' | 'On Leave' | 'Terminated';
  avatar: string;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high';
  assignee: string;
  dueDate: string;
}

export interface Meeting {
  id: number;
  title: string;
  date: string;
  time: string;
  duration: string;
  attendees: string[];
  type: 'internal' | 'client' | 'interview';
  status: 'upcoming' | 'completed' | 'cancelled';
}

const initialEmployees: Employee[] = [
  { id: 1, name: 'Alex Morgan', role: 'Sales Director', department: 'Sales', email: 'alex@example.com', phone: '(555) 123-0001', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: 2, name: 'Sarah Jenkins', role: 'Account Executive', department: 'Sales', email: 'sarah@example.com', phone: '(555) 123-0002', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: 3, name: 'Mike Ross', role: 'Legal Counsel', department: 'Legal', email: 'mike@example.com', phone: '(555) 123-0003', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: 4, name: 'Jessica Pearson', role: 'Managing Partner', department: 'Executive', email: 'jessica@example.com', phone: '(555) 123-0004', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=4' },
  { id: 5, name: 'Harvey Specter', role: 'Senior Partner', department: 'Executive', email: 'harvey@example.com', phone: '(555) 123-0005', status: 'On Leave', avatar: 'https://i.pravatar.cc/150?u=5' },
];

const initialTasks: Task[] = [
  { id: 1, title: 'Follow up with Acme Corp', description: 'Discuss Q3 renewal contract', status: 'todo', priority: 'high', assignee: 'Alex Morgan', dueDate: '2026-07-10' },
  { id: 2, title: 'Draft proposal for TechFlow', description: 'Include new enterprise features', status: 'in-progress', priority: 'medium', assignee: 'Sarah Jenkins', dueDate: '2026-07-12' },
  { id: 3, title: 'Review Q2 Sales Data', description: 'Analyze churn rate vs acquisition', status: 'review', priority: 'high', assignee: 'Jessica Pearson', dueDate: '2026-07-08' },
  { id: 4, title: 'Onboard new sales rep', description: 'Setup accounts and training schedule', status: 'done', priority: 'low', assignee: 'Alex Morgan', dueDate: '2026-07-01' },
];

const initialMeetings: Meeting[] = [
  { id: 1, title: 'Q3 Product Roadmap Review', date: '2026-07-15', time: '10:00 AM', duration: '60m', attendees: ['Alex Morgan', 'Sarah Jenkins'], type: 'internal', status: 'upcoming' },
  { id: 2, title: 'TechFlow Discovery Call', date: '2026-07-16', time: '02:00 PM', duration: '45m', attendees: ['Sarah Jenkins', 'Client'], type: 'client', status: 'upcoming' },
  { id: 3, title: 'Weekly Pipeline Sync', date: '2026-07-12', time: '09:00 AM', duration: '30m', attendees: ['Sales Team'], type: 'internal', status: 'completed' },
];

interface CRMStore {
  customers: Customer[];
  leads: Lead[];
  employees: Employee[];
  tasks: Task[];
  meetings: Meeting[];
  notifications: typeof mockNotifications;
  
  // Actions
  addCustomer: (customer: Omit<Customer, 'id'>) => void;
  updateCustomer: (id: number, customer: Partial<Customer>) => void;
  deleteCustomer: (id: number) => void;
  
  addLead: (lead: Omit<Lead, 'id'>) => void;
  updateLead: (id: number, lead: Partial<Lead>) => void;
  deleteLead: (id: number) => void;
  
  addEmployee: (employee: Omit<Employee, 'id'>) => void;
  updateEmployee: (id: number, employee: Partial<Employee>) => void;
  deleteEmployee: (id: number) => void;
  
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTaskStatus: (id: number, status: Task['status']) => void;
  deleteTask: (id: number) => void;

  addMeeting: (meeting: Omit<Meeting, 'id'>) => void;
  
  markNotificationRead: (id: number) => void;
}

export const useStore = create<CRMStore>((set) => ({
  customers: mockCustomers,
  leads: mockLeads,
  employees: initialEmployees,
  tasks: initialTasks,
  meetings: initialMeetings,
  notifications: mockNotifications,

  addCustomer: (customer) => set((state) => ({ 
    customers: [{ ...customer, id: Math.max(0, ...state.customers.map(c => c.id)) + 1 }, ...state.customers] 
  })),
  updateCustomer: (id, customer) => set((state) => ({
    customers: state.customers.map(c => c.id === id ? { ...c, ...customer } : c)
  })),
  deleteCustomer: (id) => set((state) => ({ 
    customers: state.customers.filter(c => c.id !== id) 
  })),

  addLead: (lead) => set((state) => ({ 
    leads: [{ ...lead, id: Math.max(0, ...state.leads.map(l => l.id)) + 1 }, ...state.leads] 
  })),
  updateLead: (id, lead) => set((state) => ({
    leads: state.leads.map(l => l.id === id ? { ...l, ...lead } : l)
  })),
  deleteLead: (id) => set((state) => ({ 
    leads: state.leads.filter(l => l.id !== id) 
  })),

  addEmployee: (employee) => set((state) => ({ 
    employees: [{ ...employee, id: Math.max(0, ...state.employees.map(e => e.id)) + 1 }, ...state.employees] 
  })),
  updateEmployee: (id, employee) => set((state) => ({
    employees: state.employees.map(e => e.id === id ? { ...e, ...employee } : e)
  })),
  deleteEmployee: (id) => set((state) => ({ 
    employees: state.employees.filter(e => e.id !== id) 
  })),

  addTask: (task) => set((state) => ({ 
    tasks: [{ ...task, id: Math.max(0, ...state.tasks.map(t => t.id)) + 1 }, ...state.tasks] 
  })),
  updateTaskStatus: (id, status) => set((state) => ({
    tasks: state.tasks.map(t => t.id === id ? { ...t, status } : t)
  })),
  deleteTask: (id) => set((state) => ({ 
    tasks: state.tasks.filter(t => t.id !== id) 
  })),

  addMeeting: (meeting) => set((state) => ({
    meetings: [{ ...meeting, id: Math.max(0, ...state.meetings.map(m => m.id)) + 1 }, ...state.meetings]
  })),

  markNotificationRead: (id) => set((state) => ({
    notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n)
  })),
}));
