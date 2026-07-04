import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import { ForgotPassword } from './pages/ForgotPassword';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { DashboardHome } from './pages/DashboardHome';
import { CustomerList } from './pages/customers/CustomerList';
import { AddCustomer } from './pages/customers/AddCustomer';
import { CustomerProfile } from './pages/customers/CustomerProfile';
import { EditCustomer } from './pages/customers/EditCustomer';
import { LeadManagement } from './pages/leads/LeadManagement';
import { AddLead } from './pages/leads/AddLead';
import { EditLead } from './pages/leads/EditLead';
import { EmployeeDirectory } from './pages/employees/EmployeeDirectory';
import { AddEmployee } from './pages/employees/AddEmployee';
import { EditEmployee } from './pages/employees/EditEmployee';
import { TaskBoard } from './pages/tasks/TaskBoard';
import { AddTask } from './pages/tasks/AddTask';
import { MeetingsList } from './pages/meetings/MeetingsList';
import { AddMeeting } from './pages/meetings/AddMeeting';
import { CalendarView } from './pages/calendar/CalendarView';
import { ReportsDashboard } from './pages/reports/ReportsDashboard';
import { NotificationsHub } from './pages/notifications/NotificationsHub';
import { SettingsPage } from './pages/settings/SettingsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="customers" element={<CustomerList />} />
          <Route path="customers/new" element={<AddCustomer />} />
          <Route path="customers/:id" element={<CustomerProfile />} />
          <Route path="customers/:id/edit" element={<EditCustomer />} />
          <Route path="leads" element={<LeadManagement />} />
          <Route path="leads/new" element={<AddLead />} />
          <Route path="leads/:id/edit" element={<EditLead />} />
          <Route path="employees" element={<EmployeeDirectory />} />
          <Route path="employees/new" element={<AddEmployee />} />
          <Route path="employees/:id/edit" element={<EditEmployee />} />
          <Route path="tasks" element={<TaskBoard />} />
          <Route path="tasks/new" element={<AddTask />} />
          <Route path="meetings" element={<MeetingsList />} />
          <Route path="meetings/new" element={<AddMeeting />} />
          <Route path="calendar" element={<CalendarView />} />
          <Route path="reports" element={<ReportsDashboard />} />
          <Route path="notifications" element={<NotificationsHub />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={
            <div className="p-8 lg:p-12">
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center flex flex-col items-center justify-center">
                <h2 className="text-xl font-semibold text-slate-900 mb-2">Page Under Construction</h2>
                <p className="text-slate-500 text-sm max-w-sm">
                  This section of the Universal CRM is currently being built. Please check back later or return to the main dashboard.
                </p>
              </div>
            </div>
          } />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
