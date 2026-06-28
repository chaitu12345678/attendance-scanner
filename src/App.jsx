import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import {
  LayoutDashboard, Calendar, Wallet, Users, FileText, Handshake,
  BarChart3, MessageSquare, Settings, CheckSquare, ClipboardCheck,
  Building2, PieChart, Shield, UserCog
} from 'lucide-react';
import DashboardLayout from './components/shared/DashboardLayout';
import RoleSelect from './pages/RoleSelect';

import OrgDashboard from './components/organizer/OrgDashboard';
import OrgEvents from './components/organizer/OrgEvents';
import OrgBudget from './components/organizer/OrgBudget';
import OrgTasks from './components/organizer/OrgTasks';
import OrgDocuments from './components/organizer/OrgDocuments';
import OrgSponsors from './components/organizer/OrgSponsors';
import OrgReports from './components/organizer/OrgReports';
import OrgComms from './components/organizer/OrgComms';
import OrgSettings from './components/organizer/OrgSettings';

import FacultyDashboard from './components/faculty/FacultyDashboard';
import FacultyApprovals from './components/faculty/FacultyApprovals';
import FacultyBudget from './components/faculty/FacultyBudget';
import FacultyReports from './components/faculty/FacultyReports';
import FacultyComms from './components/faculty/FacultyComms';

import AdminDashboard from './components/admin/AdminDashboard';
import AdminCalendar from './components/admin/AdminCalendar';
import AdminAnalytics from './components/admin/AdminAnalytics';
import AdminBudget from './components/admin/AdminBudget';
import AdminReports from './components/admin/AdminReports';
import AdminUsers from './components/admin/AdminUsers';

const organizerNav = [
  { path: '/organizer', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/organizer/events', label: 'Events & Activities', icon: Calendar },
  { path: '/organizer/budget', label: 'Budget & Finance', icon: Wallet },
  { path: '/organizer/tasks', label: 'Tasks & Team', icon: CheckSquare },
  { path: '/organizer/documents', label: 'Permissions & Docs', icon: FileText },
  { path: '/organizer/sponsors', label: 'Sponsors & Guests', icon: Handshake },
  { path: '/organizer/reports', label: 'Reports & Analytics', icon: BarChart3 },
  { path: '/organizer/comms', label: 'Communication Hub', icon: MessageSquare },
  { path: '/organizer/settings', label: 'Settings', icon: Settings },
];

const facultyNav = [
  { path: '/faculty', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/faculty/approvals', label: 'Approvals & Feedback', icon: ClipboardCheck },
  { path: '/faculty/budget', label: 'Budget Monitoring', icon: Wallet },
  { path: '/faculty/reports', label: 'Reports', icon: BarChart3 },
  { path: '/faculty/comms', label: 'Communication', icon: MessageSquare },
];

const adminNav = [
  { path: '/admin', label: 'College Overview', icon: LayoutDashboard },
  { path: '/admin/calendar', label: 'Event Calendar', icon: Calendar },
  { path: '/admin/analytics', label: 'Analytics', icon: PieChart },
  { path: '/admin/budget', label: 'Budget & Funds', icon: Wallet },
  { path: '/admin/reports', label: 'Reports & Compliance', icon: Shield },
  { path: '/admin/users', label: 'User Management', icon: UserCog },
];

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RoleSelect />} />

        <Route element={<DashboardLayout navItems={organizerNav} role="organizer" />}>
          <Route path="/organizer" element={<OrgDashboard />} />
          <Route path="/organizer/events" element={<OrgEvents />} />
          <Route path="/organizer/budget" element={<OrgBudget />} />
          <Route path="/organizer/tasks" element={<OrgTasks />} />
          <Route path="/organizer/documents" element={<OrgDocuments />} />
          <Route path="/organizer/sponsors" element={<OrgSponsors />} />
          <Route path="/organizer/reports" element={<OrgReports />} />
          <Route path="/organizer/comms" element={<OrgComms />} />
          <Route path="/organizer/settings" element={<OrgSettings />} />
        </Route>

        <Route element={<DashboardLayout navItems={facultyNav} role="faculty" />}>
          <Route path="/faculty" element={<FacultyDashboard />} />
          <Route path="/faculty/approvals" element={<FacultyApprovals />} />
          <Route path="/faculty/budget" element={<FacultyBudget />} />
          <Route path="/faculty/reports" element={<FacultyReports />} />
          <Route path="/faculty/comms" element={<FacultyComms />} />
        </Route>

        <Route element={<DashboardLayout navItems={adminNav} role="admin" />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/calendar" element={<AdminCalendar />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/budget" element={<AdminBudget />} />
          <Route path="/admin/reports" element={<AdminReports />} />
          <Route path="/admin/users" element={<AdminUsers />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
