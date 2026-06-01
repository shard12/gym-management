import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LayoutDashboard, User, CreditCard, ClipboardList, Dumbbell, Bell, Apple } from 'lucide-react';
import Sidebar from '../../components/layout/Sidebar';
import MemberHome from './MemberHome';
import MemberProfile from './MemberProfile';
import MemberPayments from './MemberPayments';
import MemberAttendance from './MemberAttendance';
import MemberWorkout from './MemberWorkout';
import MemberNotifications from './MemberNotifications';

const navItems = [
  { path: '/member', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/member/profile', label: 'My Profile', icon: User },
  { path: '/member/attendance', label: 'Attendance', icon: ClipboardList },
  { path: '/member/workout', label: 'Workout & Diet', icon: Dumbbell },
  { path: '/member/payments', label: 'Payments', icon: CreditCard },
  { path: '/member/notifications', label: 'Notifications', icon: Bell },
];

const MemberDashboard = () => (
  <div className="flex min-h-screen bg-slate-950">
    <Sidebar navItems={navItems} role="member" />
    <main className="flex-1 lg:pl-64">
      <div className="pt-14 lg:pt-0 min-h-screen">
        <Routes>
          <Route path="/" element={<MemberHome />} />
          <Route path="/profile" element={<MemberProfile />} />
          <Route path="/attendance" element={<MemberAttendance />} />
          <Route path="/workout" element={<MemberWorkout />} />
          <Route path="/payments" element={<MemberPayments />} />
          <Route path="/notifications" element={<MemberNotifications />} />
          <Route path="*" element={<Navigate to="/member" />} />
        </Routes>
      </div>
    </main>
  </div>
);

export default MemberDashboard;
