import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LayoutDashboard, Users, UserCheck, CreditCard, ClipboardList, Dumbbell, Bell, Settings } from 'lucide-react';
import Sidebar from '../../components/layout/Sidebar';
import AdminHome from './AdminHome';
import MembersPage from './MembersPage';
import TrainersPage from './TrainersPage';
import PaymentsPage from './PaymentsPage';
import AttendancePage from './AttendancePage';
import PlansPage from './PlansPage';
import NotificationsPage from './NotificationsPage';

const navItems = [
  { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/admin/members', label: 'Members', icon: Users },
  { path: '/admin/trainers', label: 'Trainers', icon: UserCheck },
  { path: '/admin/payments', label: 'Payments', icon: CreditCard },
  { path: '/admin/attendance', label: 'Attendance', icon: ClipboardList },
  { path: '/admin/plans', label: 'Membership Plans', icon: Dumbbell },
  { path: '/admin/notifications', label: 'Notifications', icon: Bell },
];

const AdminDashboard = () => (
  <div className="flex min-h-screen bg-slate-950">
    <Sidebar navItems={navItems} role="admin" />
    <main className="flex-1 lg:pl-64 pt-0 lg:pt-0">
      <div className="pt-14 lg:pt-0 min-h-screen">
        <Routes>
          <Route path="/" element={<AdminHome />} />
          <Route path="/members" element={<MembersPage />} />
          <Route path="/trainers" element={<TrainersPage />} />
          <Route path="/payments" element={<PaymentsPage />} />
          <Route path="/attendance" element={<AttendancePage />} />
          <Route path="/plans" element={<PlansPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="*" element={<Navigate to="/admin" />} />
        </Routes>
      </div>
    </main>
  </div>
);

export default AdminDashboard;
